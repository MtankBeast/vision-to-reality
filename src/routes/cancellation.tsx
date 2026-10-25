import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Prose } from "@/components/site/blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/cancellation")({
  head: () => seo("Cancellations and refunds", "How to cancel or change a TEND booking and how refunds work."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Cancellations and refunds" intro="Draft — this page will be reviewed before launch." />
      <Prose>
<h2>Changing or cancelling</h2><p>Please tell us as early as possible if you need to change or cancel. Notice periods will be set out here and in your confirmation.</p><h2>Refunds</h2><p>Where payment has been taken, any refund due will be returned to the original payment method.</p>
      </Prose>
    </>
  );
}
