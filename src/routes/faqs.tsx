import { createFileRoute } from "@tanstack/react-router";
import { FaqList, FinalCta, PageHeader } from "@/components/site/blocks";
import { generalFaqs, services } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/faqs")({
  head: () => seo("FAQs", "Answers about TEND services, pricing, booking, availability and quotations."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="FAQs" title="Frequently asked questions." />
      <section className="container-page max-w-3xl space-y-12 py-16">
        <div>
          <h2 className="mb-4 text-2xl font-bold">General</h2>
          <FaqList faqs={generalFaqs} />
        </div>
        {services.map((s) => (
          <div key={s.slug}>
            <h2 className="mb-4 text-2xl font-bold">{s.name}</h2>
            <FaqList faqs={s.faqs} />
          </div>
        ))}
      </section>
      <FinalCta />
    </>
  );
}
