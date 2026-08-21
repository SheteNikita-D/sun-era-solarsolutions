import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Sun } from "lucide-react";

import { QuoteButton } from "./cta";
import { BUSINESS } from "@/lib/business";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/solar-solutions", label: "Solar Solutions" },
  { to: "/proposal-3kw", label: "3KW Proposal" },
  { to: "/why-choose-us", label: "Why Choose Us" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-18">
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${BUSINESS.name} home`}>
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Sun className="size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-base leading-tight font-bold tracking-tight sm:text-lg">
            Sun_Era
            <span className="block text-[0.62rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              Solar Solutions
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "text-primary bg-secondary" }}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <QuoteButton size="sm" className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md border border-border p-2 text-foreground xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background xl:hidden"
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
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <QuoteButton className="w-full" />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
