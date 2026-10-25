import { createFileRoute } from "@tanstack/react-router";
import { FinalCta, PageHeader } from "@/components/site/blocks";
import { brand, images } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => seo("About TEND", "Why TEND Property Services exists and how we approach every job."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="About" title={brand.tagline} intro="TEND is a new property services business for homes and workplaces across central Scotland." />
      <section className="container-page grid items-center gap-12 py-16 lg:grid-cols-2">
        <img src={images.tenancy} alt="Bright, empty kitchen in a residential property" className="aspect-[4/3] w-full rounded-2xl object-cover" loading="lazy" />
        <div className="space-y-4 text-muted-foreground">
          <h2 className="text-3xl font-bold text-foreground">Why we started</h2>
          <p>Getting help with a property often means chasing replies, unclear prices and not knowing if a job is actually booked. We want to make that simpler.</p>
          <p>So we keep things straightforward: clear quotations, honest communication, and a clear distinction between a request and a confirmed booking.</p>
          <p>As we grow, we'll share genuine reviews, photos of our own work and details of our credentials here — only once they're real.</p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
