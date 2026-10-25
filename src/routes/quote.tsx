import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PageHeader } from "@/components/site/blocks";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/quote")({
  validateSearch: z.object({ service: z.string().optional() }),
  head: () => seo("Get a quote", "Request a no-obligation quotation for cleaning, moving, detailing or garden work."),
  component: QuotePage,
});

function QuotePage() {
  const { service } = Route.useSearch();
  return (
    <>
      <PageHeader eyebrow="Get a quote" title="Tell us about the job." intro="A few details help us give you an accurate, no-obligation quotation." />
      <section className="container-page grid gap-10 py-16 lg:grid-cols-12">
        <div className="lg:col-span-8"><EnquiryForm mode="quote" defaultService={service} /></div>
        <aside className="space-y-4 text-sm text-muted-foreground lg:col-span-4">
          <h2 className="text-lg font-bold text-foreground">What happens next</h2>
          <p>1. We review your request and may ask a follow-up question.</p>
          <p>2. You receive a quotation explaining what's included and the price.</p>
          <p>3. Accept it and we'll schedule the work. There's no obligation.</p>
        </aside>
      </section>
    </>
  );
}
