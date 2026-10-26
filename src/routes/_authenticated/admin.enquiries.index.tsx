import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Loader2, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { enquiryKinds, enquiryStatuses, kindLabel, statusLabel } from "@/lib/enquiries";
import { listEnquiries } from "@/lib/enquiries.functions";
import { services } from "@/lib/site";

const search = z.object({
  q: z.string().optional(),
  kind: z.enum(["all", ...enquiryKinds]).optional(),
  status: z.enum(["all", ...enquiryStatuses]).optional(),
  sort: z.enum(["newest", "oldest"]).optional(),
  page: z.number().int().min(1).optional(),
});

export const Route = createFileRoute("/_authenticated/admin/enquiries/")({
  validateSearch: search,
  component: EnquiriesPage,
});

export const categoryName = (c: string) => services.find((s) => s.slug === c)?.name ?? (c === "general" ? "General question" : c);
const fmt = (d: string) => new Date(d).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/London" });

function EnquiriesPage() {
  const s = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [q, setQ] = useState(s.q ?? "");
  useEffect(() => {
    const t = setTimeout(() => {
      if ((s.q ?? "") !== q) navigate({ search: (p) => ({ ...p, q: q || undefined, page: undefined }) });
    }, 300);
    return () => clearTimeout(t);
  }, [q, s.q, navigate]);

  const input = { search: s.q, kind: s.kind ?? "all", status: s.status ?? "all", sort: s.sort ?? "newest", page: s.page ?? 1 };
  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ["admin", "enquiries", input],
    queryFn: () => listEnquiries({ data: input }),
    placeholderData: keepPreviousData,
  });

  const set = (patch: Partial<z.infer<typeof search>>) => navigate({ search: (p) => ({ ...p, ...patch, page: undefined }) });
  const sel = "h-10 rounded-md border border-input bg-background px-3 text-sm";

  return (
    <div>
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold">Enquiries</h1>
        {isFetching && <Loader2 className="size-4 animate-spin text-muted-foreground" aria-label="Loading" />}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <div className="relative min-w-60 flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input aria-label="Search by name or email" placeholder="Search name or email" value={q} onChange={(e) => setQ(e.target.value)} className="h-10 pl-9" />
        </div>
        <select aria-label="Enquiry type" className={sel} value={input.kind} onChange={(e) => set({ kind: e.target.value as never })}>
          <option value="all">All types</option>
          <option value="quote">Quote requests</option>
          <option value="contact">Contact messages</option>
        </select>
        <select aria-label="Status" className={sel} value={input.status} onChange={(e) => set({ status: e.target.value as never })}>
          <option value="all">All statuses</option>
          {enquiryStatuses.map((st) => <option key={st} value={st}>{statusLabel[st]}</option>)}
        </select>
        <select aria-label="Sort" className={sel} value={input.sort} onChange={(e) => set({ sort: e.target.value as never })}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border bg-card">
        {isPending ? (
          <p className="p-8 text-center text-sm text-muted-foreground">Loading enquiries…</p>
        ) : isError ? (
          <div className="p-8 text-center text-sm">
            <p className="text-destructive">Couldn't load enquiries.</p>
            <Button variant="outline" size="sm" className="mt-3" onClick={() => refetch()}>Try again</Button>
          </div>
        ) : data.rows.length === 0 ? (
          <p className="p-10 text-center text-sm text-muted-foreground">
            {input.search || input.kind !== "all" || input.status !== "all" ? "No enquiries match these filters." : "No enquiries yet. New submissions will appear here."}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b bg-muted/50 text-left text-xs text-muted-foreground uppercase">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Customer</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Type / service</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Postcode</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Submitted</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {data.rows.map((r) => (
                  <tr key={`${r.kind}-${r.id}`} className="hover:bg-muted/30">
                    <td className="px-4 py-3"><p className="font-medium">{r.name}</p><p className="text-xs text-muted-foreground">{r.email}</p></td>
                    <td className="px-4 py-3"><p>{categoryName(r.category)}</p><p className="text-xs text-muted-foreground">{kindLabel[r.kind]}</p></td>
                    <td className="px-4 py-3">{r.postcode ?? "—"}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{fmt(r.createdAt)}</td>
                    <td className="px-4 py-3"><Badge variant={r.status === "new" ? "default" : "secondary"}>{statusLabel[r.status]}</Badge></td>
                    <td className="px-4 py-3 text-right">
                      <Button asChild variant="outline" size="sm">
                        <Link to="/admin/enquiries/$kind/$id" params={{ kind: r.kind, id: r.id }}>View<span className="sr-only"> enquiry from {r.name}</span></Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {data && data.pages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm">
          <p className="text-muted-foreground">{data.total} enquiries · page {data.page} of {data.pages}</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={data.page <= 1} onClick={() => navigate({ search: (p) => ({ ...p, page: data.page - 1 }) })}>Previous</Button>
            <Button variant="outline" size="sm" disabled={data.page >= data.pages} onClick={() => navigate({ search: (p) => ({ ...p, page: data.page + 1 }) })}>Next</Button>
          </div>
        </div>
      )}
    </div>
  );
}
