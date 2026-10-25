import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ClipboardCheck, MessageCircle, ReceiptText, Sparkles, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, FaqList, FinalCta, PostcodeChecker } from "@/components/site/blocks";
import { generalFaqs, images, serviceAreas, services } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Your property. Taken care of.",
      "Cleaning, moving assistance, car detailing and garden maintenance across Edinburgh, Glasgow and central Scotland.",
      images.hero,
    ),
  component: Home,
});

const values = [
  { icon: UserCheck, title: "Professional approach", text: "Punctual, respectful and careful in your home or workplace." },
  { icon: Sparkles, title: "Attention to detail", text: "Hygiene and the small finishing touches treated as part of the job." },
  { icon: MessageCircle, title: "Helpful communication", text: "Straight answers and updates from first enquiry to completion." },
  { icon: ClipboardCheck, title: "Clear next steps", text: "You always know whether something is a request, a quote or confirmed." },
  { icon: ReceiptText, title: "Transparent quotations", text: "What's included, what isn't, and what it costs — before you agree." },
];

const steps = [
  ["Choose your service", "Pick from cleaning, moving, detailing or garden care."],
  ["Tell us what you need", "Share the property, timing and any details that matter."],
  ["Receive a quote or confirmation", "We confirm your booking or send a clear quotation."],
  ["Get it done", "The agreed work is completed, and we follow up afterwards."],
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
        <img src={images.hero} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/20" />
        <div className="container-page grid min-h-[min(88vh,760px)] items-end gap-10 pb-16 pt-28 md:pb-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-navy-foreground/20 px-3 py-1 text-sm text-navy-foreground/85">
              <span className="size-2 rounded-full bg-emerald" /> Property services in central Scotland
            </p>
            <h1 className="text-5xl font-extrabold leading-[1.02] md:text-7xl">
              Your property.
              <br />
              <span className="text-emerald">Taken care of.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-navy-foreground/80">
              Property services made simpler, with clear communication from your first enquiry to the completion of your job.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-6">
                <Link to="/services">Explore our services <ArrowRight /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 border-navy-foreground/30 bg-transparent px-6 text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground">
                <Link to="/quote">Get a quote</Link>
              </Button>
            </div>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="rounded-2xl border border-navy-foreground/15 bg-navy/70 p-5 backdrop-blur">
              <p className="text-sm font-semibold">Do we cover your area?</p>
              <div className="mt-3 [&_input]:text-foreground">
                <PostcodeChecker />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-page py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <h2 className="max-w-xl text-3xl font-bold md:text-5xl">Four services, one dependable team.</h2>
          </div>
          <Link to="/services" className="inline-flex items-center gap-1 font-semibold text-accent-foreground hover:underline">
            All services <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className={`group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl bg-navy text-navy-foreground ${i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5"}`}
            >
              <img src={s.image} alt={s.imageAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
              <div className="relative p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-bold">{s.name}</h3>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
                <p className="mt-2 max-w-md text-sm text-navy-foreground/80">{s.short}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="border-y bg-card">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="text-3xl font-bold md:text-4xl">The principles behind every job.</h2>
            <p className="mt-4 text-muted-foreground">
              We're a new business, so rather than make claims, here's what we commit to on every booking.
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {values.map((v) => (
              <li key={v.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <v.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-bold">{v.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="container-page py-20 md:py-28">
        <Eyebrow>How it works</Eyebrow>
        <h2 className="max-w-xl text-3xl font-bold md:text-5xl">From enquiry to done, in four steps.</h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="bg-card p-7">
              <span className="font-display text-5xl font-extrabold text-primary/80">0{i + 1}</span>
              <h3 className="mt-6 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Areas */}
      <section className="bg-secondary">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-2">
          <div>
            <Eyebrow>Service areas</Eyebrow>
            <h2 className="text-3xl font-bold md:text-4xl">Across the Central Belt and Ayrshire.</h2>
            <p className="mt-4 max-w-md text-muted-foreground">Enter your postcode to check whether your address is covered.</p>
            <div className="mt-8 max-w-lg">
              <PostcodeChecker />
            </div>
          </div>
          <ul className="flex flex-wrap content-center gap-3">
            {serviceAreas.filter((a) => a.enabled).map((a) => (
              <li key={a.name} className="rounded-full border bg-card px-5 py-2.5 font-semibold">{a.name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <section className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="text-3xl font-bold md:text-4xl">Good to know.</h2>
          <Link to="/faqs" className="mt-6 inline-flex items-center gap-1 font-semibold text-accent-foreground hover:underline">
            All FAQs <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="lg:col-span-8">
          <FaqList faqs={generalFaqs} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
