import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { enquiryKinds, enquiryStatuses, normalisePostcode, submissionSchema } from "./enquiries";

type Result = { ok: true } | { ok: false; error: string };

// Public: anyone can submit. Uses the publishable key; RLS only allows inserting status "new" with no notes.
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => submissionSchema.parse(input))
  .handler(async ({ data }): Promise<Result> => {
    // Spam: hidden field filled, or form submitted implausibly fast. Pretend success so bots learn nothing.
    if (data.website || data.elapsedMs < 2500) return { ok: true };

    const url = process.env["SUPABASE_URL"]!;
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const db = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });

    const { error } =
      data.mode === "quote"
        ? await db.from("quote_requests").insert({
            customer_name: data.name,
            email: data.email.toLowerCase(),
            phone: data.phone ?? null,
            service_category: data.category,
            postcode: data.postcode ? normalisePostcode(data.postcode) : null,
            property_address: data.address ?? null,
            project_description: data.message,
          })
        : await db.from("contact_messages").insert({
            customer_name: data.name,
            email: data.email.toLowerCase(),
            phone: data.phone ?? null,
            enquiry_category: data.category,
            message: data.message,
          });

    if (error) {
      if (error.message.includes("rate_limited")) {
        return { ok: false, error: "We've received several requests from this email recently. Please try again later." };
      }
      console.error("submitEnquiry failed", error.code);
      return { ok: false, error: "We couldn't save your request just now. Please try again in a moment." };
    }
    return { ok: true };
  });

// ---------- Admin (every call re-checks the admin role server-side; RLS enforces it again) ----------

async function assertAdmin(ctx: { supabase: ReturnType<typeof createClient<Database>>; userId: string }) {
  const { data, error } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
  if (error || !data) throw new Error("Forbidden");
}

export const checkAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    return { isAdmin: data === true };
  });

export type EnquiryRow = {
  kind: (typeof enquiryKinds)[number];
  id: string;
  name: string;
  email: string;
  category: string;
  postcode: string | null;
  status: (typeof enquiryStatuses)[number];
  createdAt: string;
};

export const getDashboardStats = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
    const count = async (table: "quote_requests" | "contact_messages", statuses?: string[]) => {
      let q = context.supabase.from(table).select("id", { count: "exact", head: true });
      if (statuses) q = q.in("status", statuses as never);
      const { count: n, error } = await q;
      if (error) throw new Error("Could not load figures");
      return n ?? 0;
    };
    const [quotes, newQ, newC, followQ, followC, convQ, convC, contacts] = await Promise.all([
      count("quote_requests"),
      count("quote_requests", ["new"]),
      count("contact_messages", ["new"]),
      count("quote_requests", ["contacted", "quoted"]),
      count("contact_messages", ["contacted", "quoted"]),
      count("quote_requests", ["converted"]),
      count("contact_messages", ["converted"]),
      count("contact_messages"),
    ]);
    return {
      totalQuotes: quotes,
      totalContacts: contacts,
      newEnquiries: newQ + newC,
      awaitingFollowUp: followQ + followC,
      converted: convQ + convC,
    };
  });

const listInput = z.object({
  search: z.string().trim().max(100).optional(),
  kind: z.enum(["all", ...enquiryKinds]).default("all"),
  status: z.enum(["all", ...enquiryStatuses]).default("all"),
  sort: z.enum(["newest", "oldest"]).default("newest"),
  page: z.number().int().min(1).max(1000).default(1),
});
export type ListInput = z.input<typeof listInput>;
const PAGE_SIZE = 20;

export const listEnquiries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => listInput.parse(input ?? {}))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const ascending = data.sort === "oldest";
    const rows: EnquiryRow[] = [];

    if (data.kind !== "contact") {
      let q = context.supabase
        .from("quote_requests")
        .select("id, customer_name, email, service_category, postcode, status, created_at")
        .order("created_at", { ascending })
        .limit(1000);
      if (data.status !== "all") q = q.eq("status", data.status);
      const { data: r, error } = await q;
      if (error) throw new Error("Could not load enquiries");
      for (const x of r) rows.push({ kind: "quote", id: x.id, name: x.customer_name, email: x.email, category: x.service_category, postcode: x.postcode, status: x.status, createdAt: x.created_at });
    }
    if (data.kind !== "quote") {
      let q = context.supabase
        .from("contact_messages")
        .select("id, customer_name, email, enquiry_category, status, created_at")
        .order("created_at", { ascending })
        .limit(1000);
      if (data.status !== "all") q = q.eq("status", data.status);
      const { data: r, error } = await q;
      if (error) throw new Error("Could not load enquiries");
      for (const x of r) rows.push({ kind: "contact", id: x.id, name: x.customer_name, email: x.email, category: x.enquiry_category, postcode: null, status: x.status, createdAt: x.created_at });
    }

    const term = data.search?.toLowerCase();
    const filtered = term ? rows.filter((r) => r.name.toLowerCase().includes(term) || r.email.includes(term)) : rows;
    filtered.sort((a, b) => (ascending ? 1 : -1) * a.createdAt.localeCompare(b.createdAt));
    const total = filtered.length;
    const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const page = Math.min(data.page, pages);
    return { rows: filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), total, page, pages };
  });

const refInput = z.object({ kind: z.enum(enquiryKinds), id: z.string().uuid() });

export const getEnquiry = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => refInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    if (data.kind === "quote") {
      const { data: r, error } = await context.supabase.from("quote_requests").select("*").eq("id", data.id).maybeSingle();
      if (error) throw new Error("Could not load enquiry");
      if (!r) return null;
      return { kind: "quote" as const, id: r.id, name: r.customer_name, email: r.email, phone: r.phone, category: r.service_category, postcode: r.postcode, address: r.property_address, message: r.project_description, status: r.status, notes: r.internal_notes ?? "", createdAt: r.created_at, updatedAt: r.updated_at };
    }
    const { data: r, error } = await context.supabase.from("contact_messages").select("*").eq("id", data.id).maybeSingle();
    if (error) throw new Error("Could not load enquiry");
    if (!r) return null;
    return { kind: "contact" as const, id: r.id, name: r.customer_name, email: r.email, phone: r.phone, category: r.enquiry_category, postcode: null, address: null, message: r.message, status: r.status, notes: r.internal_notes ?? "", createdAt: r.created_at, updatedAt: r.updated_at };
  });

export const updateEnquiry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    refInput.extend({ status: z.enum(enquiryStatuses), notes: z.string().max(5000) }).parse(input),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const table = data.kind === "quote" ? "quote_requests" : "contact_messages";
    const { data: r, error } = await context.supabase
      .from(table)
      .update({ status: data.status, internal_notes: data.notes.trim() || null })
      .eq("id", data.id)
      .select("id, updated_at")
      .maybeSingle();
    if (error || !r) throw new Error("Could not save changes");
    return { updatedAt: r.updated_at };
  });
