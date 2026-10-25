import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/lib/site";

const schema = z.object({
  category: z.string().min(1, "Choose a category"),
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  postcode: z.string().trim().max(10).optional(),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(2000),
});

/**
 * Enquiry / quotation form. Validation is live; saving submissions is wired up
 * in the backend phase (see roadmap.md), so for now we say so honestly.
 */
export function EnquiryForm({ mode, defaultService }: { mode: "quote" | "contact"; defaultService?: string | undefined }) {
  const [errors, setErrors] = useState<Partial<Record<"category" | "name" | "email" | "message", string>>>({});
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = schema.safeParse(data);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setDone(true);
  };

  if (done) {
    return (
      <div role="status" className="rounded-2xl border bg-card p-8">
        <h2 className="text-2xl font-bold">Thanks — your details look good.</h2>
        <p className="mt-3 text-muted-foreground">
          Online requests aren't being received just yet while we finish setting up. Nothing has been sent, and you
          haven't been charged or booked. Please check back soon.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>Back to form</Button>
      </div>
    );
  }

  const field = "mt-1.5 text-sm text-destructive";
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border bg-card p-6 md:p-8">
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
        {errors.category && <p className={field}>{errors.category}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" autoComplete="name" className="mt-2 h-11" />
          {errors.name && <p className={field}>{errors.name}</p>}
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" className="mt-2 h-11" />
          {errors.email && <p className={field}>{errors.email}</p>}
        </div>
      </div>
      {mode === "quote" && (
        <div>
          <Label htmlFor="postcode">Property postcode</Label>
          <Input id="postcode" name="postcode" autoComplete="postal-code" className="mt-2 h-11 sm:max-w-48" />
        </div>
      )}
      <div>
        <Label htmlFor="message">{mode === "quote" ? "Describe the job" : "Message"}</Label>
        <Textarea id="message" name="message" rows={6} className="mt-2" placeholder={mode === "quote" ? "Property type, rooms, preferred dates, access…" : ""} />
        {errors.message && <p className={field}>{errors.message}</p>}
      </div>
      <p className="text-xs text-muted-foreground">
        We use your details only to respond to this {mode === "quote" ? "request" : "enquiry"}. See our{" "}
        <Link to="/privacy" className="underline">privacy policy</Link>.
      </p>
      <Button type="submit" size="lg" className="h-12 w-full sm:w-auto">
        {mode === "quote" ? "Request a quote" : "Send enquiry"}
      </Button>
    </form>
  );
}
