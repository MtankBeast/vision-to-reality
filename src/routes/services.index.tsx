import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FinalCta, PageHeader } from "@/components/site/blocks";
import { Badge } from "@/components/ui/badge";
import { bookingModelLabel, services } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () => seo("Services", "Cleaning, moving assistance, car detailing and garden maintenance in central Scotland."),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Practical help for your property." intro="Choose a service to see what's included, how pricing works and how to book." />
      <section className="container-page space-y-6 py-16">
        {services.map((s, i) => (
          <Link
            key={s.slug}
            to="/services/$slug"
            params={{ slug: s.slug }}
            className="group grid overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-lg md:grid-cols-2"
          >
            <img src={s.image} alt={s.imageAlt} loading="lazy" className={`h-64 w-full object-cover md:h-full ${i % 2 ? "md:order-2" : ""}`} />
            <div className="flex flex-col justify-center p-8 md:p-12">
              <Badge variant="secondary" className="w-fit">{bookingModelLabel[s.bookingModel]}</Badge>
              <h2 className="mt-4 text-3xl font-bold">{s.name}</h2>
              <p className="mt-3 text-muted-foreground">{s.intro}</p>
              <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                {s.options.map((o) => (
                  <li key={o.name} className="rounded-md bg-muted px-2.5 py-1">{o.name}</li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-1 font-semibold text-accent-foreground">
                View {s.name.toLowerCase()} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </section>
      <FinalCta />
    </>
  );
}
