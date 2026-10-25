import { Link } from "@tanstack/react-router";
import { brand, serviceAreas, services } from "@/lib/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container-page grid gap-10 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo onDark className="h-12" />
          <p className="mt-5 max-w-xs text-sm text-navy-foreground/70">
            {brand.tagline} Property services across central Scotland.
          </p>
          {brand.email && <p className="mt-4 text-sm">{brand.email}</p>}
          {brand.phone && <p className="text-sm">{brand.phone}</p>}
        </div>
        <FooterCol title="Services">
          {services.map((s) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="hover:text-emerald">
              {s.name}
            </Link>
          ))}
        </FooterCol>
        <FooterCol title="Areas">
          {serviceAreas.filter((a) => a.enabled).map((a) => (
            <Link key={a.name} to="/service-areas" className="hover:text-emerald">
              {a.name}
            </Link>
          ))}
        </FooterCol>
        <FooterCol title="Company">
          <Link to="/about" className="hover:text-emerald">About TEND</Link>
          <Link to="/how-it-works" className="hover:text-emerald">How it works</Link>
          <Link to="/faqs" className="hover:text-emerald">FAQs</Link>
          <Link to="/contact" className="hover:text-emerald">Contact</Link>
        </FooterCol>
        <FooterCol title="Legal">
          <Link to="/privacy" className="hover:text-emerald">Privacy policy</Link>
          <Link to="/cookies" className="hover:text-emerald">Cookie preferences</Link>
          <Link to="/terms" className="hover:text-emerald">Terms</Link>
          <Link to="/cancellation" className="hover:text-emerald">Cancellations & refunds</Link>
        </FooterCol>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="container-page py-6 text-xs text-navy-foreground/60">
          © {year} {brand.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="md:col-span-2">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-4 flex flex-col gap-2.5 text-sm text-navy-foreground/70">{children}</div>
    </div>
  );
}
