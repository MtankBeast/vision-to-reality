import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Eyebrow, FaqList, FinalCta, PostcodeChecker } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";
import { bookingModelLabel, getService } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo(loaderData.service.name, loaderData.service.intro, loaderData.service.image)
      : { meta: [{ title: "Service not found" }, { name: "robots", content: "noindex" }] },
  component: ServicePage,
});

const steps: Record<string, string[]> = {
  instant: ["Choose a date and time", "Confirm your details", "Receive your confirmation"],
  request: ["Send a booking request", "We review availability", "You receive confirmation"],
  quote: ["Describe the job", "We prepare a quotation", "Accept, and we schedule it"],
};

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
        <img src={s.image} alt={s.imageAlt} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
        <div className="container-page py-24 md:py-32">
          <Link to="/services" className="text-sm text-navy-foreground/70 hover:text-navy-foreground">← All services</Link>
          <h1 className="mt-4 text-5xl font-extrabold md:text-6xl">{s.name}</h1>
          <p className="mt-5 max-w-xl text-lg text-navy-foreground/80">{s.intro}</p>
          <Button asChild size="lg" className="mt-8 h-12">
            <Link to="/quote" search={{ service: s.slug }}>{s.bookingModel === "quote" ? "Request a quote" : "Request a booking"} <ArrowRight /></Link>
          </Button>
        </div>
      </section>

      <section className="container-page grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Options</Eyebrow>
          <h2 className="text-3xl font-bold">What we offer</h2>
          <ul className="mt-6 divide-y rounded-xl border bg-card">
            {s.options.map((o) => (
              <li key={o.name} className="p-5">
                <p className="font-semibold">{o.name}</p>
                <p className="text-sm text-muted-foreground">{o.detail}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 text-lg font-bold">Suitable for</h3>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            {s.suitableFor.map((x) => <li key={x}>— {x}</li>)}
          </ul>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          <div className="rounded-xl border bg-card p-6">
            <h3 className="font-bold">Typically included</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {s.included.map((x) => (
                <li key={x} className="flex gap-2"><Check className="size-4 shrink-0 text-primary" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <h3 className="font-bold">Not included</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {s.excluded.map((x) => (
                <li key={x} className="flex gap-2"><Minus className="size-4 shrink-0" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-accent p-6 text-accent-foreground sm:col-span-2">
            <h3 className="font-bold">How pricing works</h3>
            <p className="mt-2 text-sm">{s.pricing}</p>
            <p className="mt-4 text-sm font-semibold">What affects the cost</p>
            <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
              {s.costFactors.map((x) => <li key={x}>• {x}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y bg-card">
        <div className="container-page py-16">
          <Eyebrow>{bookingModelLabel[s.bookingModel]}</Eyebrow>
          <h2 className="text-3xl font-bold">How to book</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {(steps[s.bookingModel] ?? []).map((t, i) => (
              <li key={t} className="flex items-center gap-4">
                <span className="grid size-10 place-items-center rounded-full bg-primary font-bold text-primary-foreground">{i + 1}</span>
                <span className="font-semibold">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page grid gap-12 py-20 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">{s.name} questions</h2>
          <div className="mt-6"><FaqList faqs={s.faqs} /></div>
        </div>
        <div>
          <h2 className="text-2xl font-bold">Check your postcode</h2>
          <p className="mt-2 text-muted-foreground">See whether {s.name.toLowerCase()} is available at your address.</p>
          <div className="mt-6"><PostcodeChecker /></div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
