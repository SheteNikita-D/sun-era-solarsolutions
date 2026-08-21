import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle, Sun } from "lucide-react";

import { BUSINESS, whatsappUrl } from "@/lib/business";
import { trackContactEvent } from "@/lib/analytics";

const QUICK = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/solar-solutions", label: "Solar Solutions" },
  { to: "/proposal-3kw", label: "3KW Proposal" },
  { to: "/why-choose-us", label: "Why Choose Us" },
] as const;

const LEGAL = [
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms & Conditions" },
] as const;

export function Footer() {
  return (
    <footer className="mt-20 bg-charcoal text-charcoal-foreground">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-md bg-gold text-gold-foreground">
              <Sun className="size-5" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold">Sun_Era Solar Solutions</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-charcoal-foreground/70">
            Solar solutions for homes and businesses — on-grid and off-grid systems, solar
            street lights and house wiring, with quality components and professional
            installation.
          </p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
            Quick Links
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-charcoal-foreground/70 transition-colors hover:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Information">
          <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
            Information
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {LEGAL.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-charcoal-foreground/70 transition-colors hover:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={`tel:${BUSINESS.phoneDial}`}
                onClick={() => void trackContactEvent("call_cta_clicked")}
                className="flex items-start gap-2.5 text-charcoal-foreground/80 hover:text-gold"
              >
                <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => void trackContactEvent("message_cta_clicked")}
                className="flex items-start gap-2.5 text-charcoal-foreground/80 hover:text-gold"
              >
                <MessageCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                Message on WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-start gap-2.5 break-all text-charcoal-foreground/80 hover:text-gold"
              >
                <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-charcoal-foreground/70">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <address className="not-italic">
                {BUSINESS.address.line1}, {BUSINESS.address.line2},<br />
                {BUSINESS.address.city}, {BUSINESS.address.district},<br />
                {BUSINESS.address.state} – {BUSINESS.address.pincode}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-charcoal-foreground/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-charcoal-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sun_Era Solar Solutions. All rights reserved.</p>
          <Link to="/admin/login" className="hover:text-gold">
            Business login
          </Link>
        </div>
      </div>
    </footer>
  );
}
