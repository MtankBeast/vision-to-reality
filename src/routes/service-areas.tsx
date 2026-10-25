import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { FinalCta, PageHeader, PostcodeChecker } from "@/components/site/blocks";
import { serviceAreas } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/service-areas")({
  head: () => seo("Service areas", "Check whether TEND covers your postcode in Edinburgh, Glasgow, West Lothian, Lanarkshire or Ayrshire."),
  component: Page,
});

function Page() {
  const areas = serviceAreas.filter((a) => a.enabled);
  return (
    <>
      <PageHeader eyebrow="Service areas" title="Where we work." intro="Enter your postcode for a quick check. Coverage may vary by service." />
      <section className="container-page py-14">
        <div className="max-w-xl"><PostcodeChecker /></div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((a) => (
            <li key={a.name} className="rounded-xl border bg-card p-5">
              <p className="flex items-center gap-2 font-bold"><MapPin className="size-4 text-primary" />{a.name}</p>
              <p className="mt-2 text-xs text-muted-foreground">{a.prefixes.join(", ")}</p>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta />
    </>
  );
}
