import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Prose } from "@/components/site/blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => seo("Privacy policy", "How TEND Property Services collects and uses personal information."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" intro="Draft — this page will be reviewed before launch." />
      <Prose>
<h2>What we collect</h2><p>When you enquire or book, we collect your name, contact details, property address and the details of the job.</p><h2>How we use it</h2><p>Only to respond to you, provide the service, and meet legal obligations. We do not sell personal data.</p><h2>Your rights</h2><p>Under UK GDPR you can request access to, correction of, or deletion of your data. Contact details for requests will be published here.</p>
      </Prose>
    </>
  );
}
