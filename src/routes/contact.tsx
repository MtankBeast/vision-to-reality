import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/blocks";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { brand } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact", "Get in touch with TEND Property Services with a question or enquiry."),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch." intro="Questions about a service, an existing booking or something else — send us a message." />
      <section className="container-page grid gap-10 py-16 lg:grid-cols-12">
        <div className="lg:col-span-8"><EnquiryForm mode="contact" /></div>
        <aside className="text-sm text-muted-foreground lg:col-span-4">
          <h2 className="text-lg font-bold text-foreground">Other ways to reach us</h2>
          {brand.email || brand.phone ? (
            <div className="mt-3 space-y-1">
              {brand.email && <p>{brand.email}</p>}
              {brand.phone && <p>{brand.phone}</p>}
            </div>
          ) : (
            <p className="mt-3">Phone and email details will be added here soon. For now, please use the form.</p>
          )}
        </aside>
      </section>
    </>
  );
}
