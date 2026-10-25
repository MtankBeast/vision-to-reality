import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, MapPin, XCircle } from "lucide-react";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { checkPostcode, type PostcodeResult } from "@/lib/site";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-accent-foreground">
      <span className="h-px w-6 bg-primary" />
      {children}
    </p>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="border-b bg-card">
      <div className="container-page py-16 md:py-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-3xl text-4xl font-bold md:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
      </div>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="divide-y rounded-xl border bg-card">
      {faqs.map((f, i) => (
        <AccordionItem key={i} value={`f${i}`} className="border-0 px-5">
          <AccordionTrigger className="text-left text-base font-semibold">{f.q}</AccordionTrigger>
          <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function PostcodeChecker() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<PostcodeResult | null>(null);
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setResult(checkPostcode(value));
        }}
        className="flex flex-col gap-2 sm:flex-row"
      >
        <label htmlFor="postcode" className="sr-only">Your postcode</label>
        <Input
          id="postcode"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. EH54 6AA"
          autoComplete="postal-code"
          className="h-12 bg-background text-base"
        />
        <Button type="submit" size="lg" className="h-12">
          <MapPin /> Check postcode
        </Button>
      </form>
      <div aria-live="polite" className="mt-3 min-h-6 text-sm">
        {result?.status === "invalid" && <p className="text-destructive">Please enter a full UK postcode.</p>}
        {result?.status === "covered" && (
          <p className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="size-4 text-primary" /> Good news — {result.postcode} is within our {result.area} area.
          </p>
        )}
        {result?.status === "not-covered" && (
          <p className="flex items-center gap-2 text-muted-foreground">
            <XCircle className="size-4" /> {result.postcode} isn't in our current areas yet. You can still{" "}
            <Link to="/contact" className="font-medium text-foreground underline">get in touch</Link>.
          </p>
        )}
      </div>
    </div>
  );
}

export function FinalCta() {
  return (
    <section className="container-page py-20">
      <div className="relative overflow-hidden rounded-3xl bg-navy px-8 py-14 text-navy-foreground md:px-14">
        <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-primary/25 blur-3xl" />
        <div className="relative max-w-2xl">
          <h2 className="text-3xl font-bold md:text-4xl">Tell us what needs doing.</h2>
          <p className="mt-4 text-navy-foreground/75">
            Share a few details and we'll come back with clear next steps — a confirmed booking or a no-obligation quotation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/quote">Get a quote <ArrowRight /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-navy-foreground/30 bg-transparent text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground">
              <Link to="/services">Explore services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page max-w-3xl py-14 text-muted-foreground [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:space-y-1">
      {children}
    </div>
  );
}
