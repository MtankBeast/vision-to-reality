import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, quoteSchema } from "@/lib/enquiries";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { services } from "@/lib/site";

type FieldErrors = Partial<Record<string, string>>;

/** Quote / contact form. Validates in the browser, then again on the server before saving. */
export function EnquiryForm({ mode, defaultService }: { mode: "quote" | "contact"; defaultService?: string | undefined }) {
  const submit = useServerFn(submitEnquiry);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, [done]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const raw = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const r = (mode === "quote" ? quoteSchema : contactSchema).safeParse(raw);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setServerError(null);
    setSubmitting(true);
    try {
      const res = await submit({
        data: { ...r.data, mode, website: raw["website"] ?? "", elapsedMs: Date.now() - startedAt.current } as never,
      });
      if (res.ok) setDone(true);
      else setServerError(res.error);
    } catch {
      setServerError("We couldn't send your request. Please check your details and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div role="status" className="rounded-2xl border bg-card p-8">
        <h2 className="text-2xl font-bold">Thank you — we've received your {mode === "quote" ? "request" : "message"}.</h2>
        <p className="mt-3 text-muted-foreground">
          {mode === "quote"
            ? "We'll review the details and get back to you with a quotation or a follow-up question. This is not a confirmed booking, and you haven't been charged."
            : "We'll read your message and reply by email as soon as we can."}
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>Send another</Button>
      </div>
    );
  }

  const field = "mt-1.5 text-sm text-destructive";
  return (
    <form onSubmit={onSubmit} noValidate aria-busy={submitting} className="space-y-5 rounded-2xl border bg-card p-6 md:p-8">
      {/* Honeypot: hidden from people, often filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <Label htmlFor="category">{mode === "quote" ? "Service" : "Enquiry about"}</Label>
        <select
          id="category"
          name="category"
          defaultValue={defaultService ?? ""}
          className="mt-2 h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="" disabled>Select…</option>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          {mode === "contact" && <option value="general">General question</option>}
        </select>
        {errors["category"] && <p className={field}>{errors["category"]}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" autoComplete="name" className="mt-2 h-11" />
          {errors["name"] && <p className={field}>{errors["name"]}</p>}
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" className="mt-2 h-11" />
          {errors["email"] && <p className={field}>{errors["email"]}</p>}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone">Phone <span className="font-normal text-muted-foreground">(optional)</span></Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" className="mt-2 h-11" />
          {errors["phone"] && <p className={field}>{errors["phone"]}</p>}
        </div>
        {mode === "quote" && (
          <div>
            <Label htmlFor="postcode">Property postcode</Label>
            <Input id="postcode" name="postcode" autoComplete="postal-code" className="mt-2 h-11 sm:max-w-48" />
            {errors["postcode"] && <p className={field}>{errors["postcode"]}</p>}
          </div>
        )}
      </div>
      {mode === "quote" && (
        <div>
          <Label htmlFor="address">Property address <span className="font-normal text-muted-foreground">(optional)</span></Label>
          <Input id="address" name="address" autoComplete="street-address" className="mt-2 h-11" />
        </div>
      )}
      <div>
        <Label htmlFor="message">{mode === "quote" ? "Describe the job" : "Message"}</Label>
        <Textarea id="message" name="message" rows={6} className="mt-2" placeholder={mode === "quote" ? "Property type, rooms, preferred dates, access…" : ""} />
        {errors["message"] && <p className={field}>{errors["message"]}</p>}
      </div>
      <p className="text-xs text-muted-foreground">
        We use your details only to respond to this {mode === "quote" ? "request" : "enquiry"}. See our{" "}
        <Link to="/privacy" className="underline">privacy policy</Link>.
      </p>
      {serverError && <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{serverError}</p>}
      <Button type="submit" size="lg" className="h-12 w-full sm:w-auto" disabled={submitting}>
        {submitting && <Loader2 className="animate-spin" />}
        {submitting ? "Sending…" : mode === "quote" ? "Request a quote" : "Send enquiry"}
      </Button>
    </form>
  );
}
