import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { getDashboardStats } from "@/lib/enquiries.functions";

const statsQuery = queryOptions({ queryKey: ["admin", "stats"], queryFn: () => getDashboardStats() });

export const Route = createFileRoute("/_authenticated/admin/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(statsQuery),
  component: Overview,
  errorComponent: () => <p className="text-destructive">Couldn't load the overview. Try refreshing.</p>,
});

function Overview() {
  const { data } = useSuspenseQuery(statsQuery);
  const empty = data.totalQuotes + data.totalContacts === 0;
  const cards = [
    { label: "Total quote requests", value: data.totalQuotes },
    { label: "New enquiries", value: data.newEnquiries, link: "new" as const },
    { label: "Awaiting follow-up", value: data.awaitingFollowUp, hint: "Contacted or quoted" },
    { label: "Converted", value: data.converted, link: "converted" as const },
  ];
  return (
    <div>
      <h1 className="text-2xl font-bold">Overview</h1>
      <p className="mt-1 text-sm text-muted-foreground">Quote requests and contact messages from the website.</p>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border bg-card p-5">
            <dt className="text-sm text-muted-foreground">{c.label}</dt>
            <dd className="mt-2 text-3xl font-bold">{c.value}</dd>
            {c.hint && <p className="mt-1 text-xs text-muted-foreground">{c.hint}</p>}
            {c.link && (
              <Link to="/admin/enquiries" search={{ status: c.link }} className="mt-2 inline-block text-xs font-medium text-primary underline">
                View
              </Link>
            )}
          </div>
        ))}
      </dl>
      {empty ? (
        <div className="mt-8 rounded-xl border border-dashed bg-card p-10 text-center">
          <h2 className="font-semibold">No enquiries yet</h2>
          <p className="mt-1 text-sm text-muted-foreground">New quote requests and contact messages will appear here as soon as customers submit them.</p>
        </div>
      ) : (
        <Button asChild className="mt-8"><Link to="/admin/enquiries">Open enquiries</Link></Button>
      )}
    </div>
  );
}
