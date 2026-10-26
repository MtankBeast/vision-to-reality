import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { enquiryKinds, enquiryStatuses, kindLabel, statusLabel, type EnquiryKind, type EnquiryStatus } from "@/lib/enquiries";
import { getEnquiry, updateEnquiry } from "@/lib/enquiries.functions";
import { services } from "@/lib/site";

export const Route = createFileRoute("/_authenticated/admin/enquiries/$kind/$id")({
  beforeLoad: ({ params }) => {
    if (!(enquiryKinds as readonly string[]).includes(params.kind)) throw notFound();
  },
  component: Detail,
  notFoundComponent: () => <p>That enquiry doesn't exist.</p>,
});

const categoryName = (c: string) => services.find((s) => s.slug === c)?.name ?? (c === "general" ? "General question" : c);
const fmt = (d: string) => new Date(d).toLocaleString("en-GB", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/London" });

function Detail() {
  const { kind, id } = Route.useParams() as { kind: EnquiryKind; id: string };
  const qc = useQueryClient();
  const key = ["admin", "enquiry", kind, id];
  const { data, isPending, isError } = useQuery({ queryKey: key, queryFn: () => getEnquiry({ data: { kind, id } }) });
  const [status, setStatus] = useState<EnquiryStatus>("new");
  const [notes, setNotes] = useState("");
  useEffect(() => {
    if (data) {
      setStatus(data.status);
      setNotes(data.notes);
    }
  }, [data]);

  const save = useMutation({
    mutationFn: () => updateEnquiry({ data: { kind, id, status, notes } }),
    onSuccess: async () => {
      toast.success("Changes saved");
      await qc.invalidateQueries({ queryKey: ["admin"] });
    },
    onError: () => toast.error("Couldn't save changes. Please try again."),
  });

  const back = (
    <Link to="/admin/enquiries" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeft className="size-4" /> Back to enquiries
    </Link>
  );
  if (isPending) return <div>{back}<p className="mt-6 text-sm text-muted-foreground">Loading…</p></div>;
  if (isError) return <div>{back}<p className="mt-6 text-destructive">Couldn't load this enquiry.</p></div>;
  if (!data) return <div>{back}<p className="mt-6">That enquiry doesn't exist.</p></div>;

  const dirty = status !== data.status || notes !== data.notes;
  const rows: [string, React.ReactNode][] = [
    ["Email", <a href={`mailto:${data.email}`} className="underline">{data.email}</a>],
    ["Phone", data.phone ? <a href={`tel:${data.phone}`} className="underline">{data.phone}</a> : "Not provided"],
    [kind === "quote" ? "Service" : "Enquiry about", categoryName(data.category)],
    ...(kind === "quote" ? ([["Postcode", data.postcode ?? "Not provided"], ["Address", data.address ?? "Not provided"]] as [string, React.ReactNode][]) : []),
    ["Submitted", fmt(data.createdAt)],
  ];

  return (
    <div>
      {back}
      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border bg-card p-6 lg:col-span-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase">{kindLabel[kind]}</p>
          <h1 className="mt-1 text-2xl font-bold">{data.name}</h1>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {rows.map(([k, v]) => (
              <div key={k}><dt className="text-xs text-muted-foreground">{k}</dt><dd className="mt-0.5 text-sm break-words">{v}</dd></div>
            ))}
          </dl>
          <h2 className="mt-6 text-xs text-muted-foreground">{kind === "quote" ? "Project description" : "Message"}</h2>
          <p className="mt-1 text-sm whitespace-pre-wrap">{data.message}</p>
        </section>
        <form
          className="space-y-4 self-start rounded-xl border bg-card p-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (!save.isPending) save.mutate();
          }}
        >
          <div>
            <Label htmlFor="status">Status</Label>
            <select id="status" value={status} onChange={(e) => setStatus(e.target.value as EnquiryStatus)} className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
              {enquiryStatuses.map((s) => <option key={s} value={s}>{statusLabel[s]}</option>)}
            </select>
          </div>
          <div>
            <Label htmlFor="notes">Internal notes</Label>
            <Textarea id="notes" rows={6} maxLength={5000} value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-2" placeholder="Only visible to administrators" />
          </div>
          <Button type="submit" className="w-full" disabled={!dirty || save.isPending}>
            {save.isPending && <Loader2 className="animate-spin" />} Save changes
          </Button>
          <p className="text-xs text-muted-foreground">Last updated {fmt(data.updatedAt)}</p>
        </form>
      </div>
    </div>
  );
}
