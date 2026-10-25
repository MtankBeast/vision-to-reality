import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Prose } from "@/components/site/blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/cookies")({
  head: () => seo("Cookie preferences", "How TEND uses cookies and similar technologies."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Cookie preferences" intro="Draft — this page will be reviewed before launch." />
      <Prose>
<h2>Essential storage</h2><p>We store your light or dark mode choice in your browser. This is not used for tracking.</p><h2>Analytics and marketing</h2><p>We do not currently use analytics or marketing cookies. If that changes, you will be asked for consent first.</p>
      </Prose>
    </>
  );
}
