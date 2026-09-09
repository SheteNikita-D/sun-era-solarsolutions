import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { QuoteButton } from "./cta";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { BUSINESS } from "@/lib/business";
import { useLang } from "@/lib/lang";
import type { StringKey } from "@/lib/translations";

const NAV: { to: string; key: StringKey }[] = [
  { to: "/", key: "nav.home" },
  { to: "/about", key: "nav.about" },
  { to: "/services", key: "nav.services" },
  { to: "/solar-solutions", key: "nav.solarSolutions" },
  { to: "/proposal-3kw", key: "nav.proposal" },
  { to: "/why-choose-us", key: "nav.whyUs" },
  { to: "/faq", key: "nav.faq" },
  { to: "/contact", key: "nav.contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container-page flex h-20 items-center justify-between gap-4 lg:h-24">
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label={`${BUSINESS.name} home`}
        >
          <Logo className="h-12 w-auto sm:h-14 lg:h-16" />
          <span className="font-display leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-primary sm:text-2xl lg:text-[1.7rem]">
              Sun_Era
            </span>
            <span className="block text-[0.7rem] font-bold tracking-[0.22em] text-charcoal uppercase sm:text-xs lg:text-sm">
              {t("brand.tagline")}
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden min-w-0 lg:block">
          <ul className="flex items-center gap-0 xl:gap-1">
            {NAV.map((item) => (
              <li key={item.to} className="shrink-0">
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "text-primary bg-secondary" }}
                  className="rounded-md px-2 py-2 text-[0.8rem] font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground xl:px-3 xl:text-sm"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle className="hidden sm:flex" />
          <QuoteButton size="sm" className="hidden 2xl:inline-flex" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md border border-border p-2 text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background lg:hidden"
        >
          <ul className="container-page grid gap-1 py-3">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "text-primary bg-secondary" }}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-foreground"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <LanguageToggle className="w-fit" />
            </li>
            <li className="pt-2">
              <QuoteButton className="w-full" />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
