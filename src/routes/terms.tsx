import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Prose } from "@/components/site/blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => seo("Terms and conditions", "Terms that apply to TEND Property Services bookings."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms and conditions" intro="Draft — this page will be reviewed before launch." />
      <Prose>
<h2>Bookings</h2><p>A booking is only confirmed when we tell you it is confirmed. Requests and quotations are not bookings.</p><h2>Quotations</h2><p>Quotations are based on the information you give us. If the job differs significantly, we will discuss any change before continuing.</p><h2>Access</h2><p>Please make sure we can access the property at the agreed time.</p>
      </Prose>
    </>
  );
}
