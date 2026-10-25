import { createFileRoute } from "@tanstack/react-router";
import { FinalCta, PageHeader } from "@/components/site/blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/how-it-works")({
  head: () => seo("How it works", "How booking and quotations work with TEND, from first enquiry to completed job."),
  component: Page,
});

const models = [
  { t: "Book online", d: "For simple, standard jobs. Pick a time, confirm your details, and receive confirmation." },
  { t: "Request a booking", d: "Send your preferred dates. We check availability and confirm — until then it's a request, not a booking." },
  { t: "Quotation first", d: "For jobs that vary — moves, after-builders cleans, overgrown gardens. We price it before anything is agreed." },
];
const steps = [
  ["Choose your service", "Browse services and check that we cover your postcode."],
  ["Tell us what you need", "Share the property, timing and anything we should know about access or condition."],
  ["Receive a quote or confirmation", "You'll get a clear confirmation or a quotation listing what's included."],
  ["Get the agreed service completed", "We carry out the work as agreed and follow up afterwards."],
];

function Page() {
  return (
    <>
      <PageHeader eyebrow="How it works" title="Clear from the first message." intro="You'll always know where things stand: request, quotation or confirmed booking." />
      <section className="container-page py-16">
        <ol className="relative space-y-10 border-l-2 border-primary/30 pl-8">
          {steps.map(([t, d], i) => (
            <li key={t} className="relative">
              <span className="absolute -left-[3.05rem] grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
              <h2 className="text-xl font-bold">{t}</h2>
              <p className="mt-1 max-w-xl text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="border-y bg-card">
        <div className="container-page py-16">
          <h2 className="text-3xl font-bold">Three ways to book</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {models.map((m) => (
              <div key={m.t} className="rounded-xl border bg-background p-6">
                <h3 className="font-bold">{m.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{m.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
