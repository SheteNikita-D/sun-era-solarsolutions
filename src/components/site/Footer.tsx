import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle, Instagram, Sun, LayoutDashboard } from "lucide-react";

import { Logo } from "./Logo";
import { BUSINESS, whatsappUrl } from "@/lib/business";
import { externalClick } from "@/lib/external";
import { trackContactEvent } from "@/lib/analytics";
import { useLang } from "@/lib/lang";
import type { StringKey } from "@/lib/translations";
import { supabase } from "@/integrations/supabase/client";

const QUICK: { to: string; key: StringKey }[] = [
  { to: "/about", key: "nav.about" },
  { to: "/services", key: "nav.services" },
  { to: "/solar-solutions", key: "nav.solarSolutions" },
  { to: "/proposal-3kw", key: "nav.proposal" },
  { to: "/why-choose-us", key: "nav.whyUs" },
];

const LEGAL: { to: string; key: StringKey }[] = [
  { to: "/faq", key: "nav.faq" },
  { to: "/contact", key: "nav.contact" },
  { to: "/privacy", key: "footer.privacy" },
  { to: "/terms", key: "footer.terms" },
];

export function Footer() {
  const { t } = useLang();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (!user) return;
      const { data: admin } = await supabase
        .from("admins")
        .select("id")
        .eq("id", user.id)
        .maybeSingle();
      if (active && admin) setIsAdmin(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <footer className="mt-20 bg-charcoal text-charcoal-foreground">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center rounded-md bg-white p-1.5">
              <Logo className="h-9 w-auto" />
            </span>
            <span className="font-display text-lg font-bold">Sun_Era Solar Solutions</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-charcoal-foreground/70">
            {t("footer.about")}
          </p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
            {t("footer.quick")}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-charcoal-foreground/70 transition-colors hover:text-gold"
                >
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Information">
          <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
            {t("footer.info")}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {LEGAL.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-charcoal-foreground/70 transition-colors hover:text-gold"
                >
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
            {t("footer.contact")}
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
                onClick={externalClick(whatsappUrl(), () => void trackContactEvent("message_cta_clicked"))}
                className="flex items-start gap-2.5 text-charcoal-foreground/80 hover:text-gold"
              >
                <MessageCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {t("footer.whatsapp")}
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
            <li>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-charcoal-foreground/80 hover:text-gold"
              >
                <Instagram className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {BUSINESS.instagramHandle}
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
        <div className="container-page relative flex justify-center py-5 text-xs text-charcoal-foreground/60">
          <p className="text-center">
            © {new Date().getFullYear()} Sun_Era Solar Solutions. {t("footer.rights")}
          </p>
          {isAdmin && (
            <Link
              to="/admin"
              className="absolute right-10 bottom-1/2 z-10 inline-flex translate-y-1/2 items-center gap-1.5 rounded-md bg-gold px-3 py-1.5 text-xs font-semibold text-charcoal transition-opacity hover:opacity-90"
            >
              <LayoutDashboard className="size-3.5" aria-hidden="true" />
              Dashboard
            </Link>
          )}
          <Link
            to="/admin/login"
            aria-label="Staff area"
            title="Staff area"
            rel="nofollow"
            className="absolute right-0 bottom-1/2 z-10 inline-flex translate-y-1/2 items-center justify-center rounded-full p-1.5 text-charcoal-foreground/25 transition-colors hover:text-gold focus-visible:text-gold"
          >
            <Sun className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
