import { createFileRoute } from "@tanstack/react-router";

import installImage from "@/assets/install-solar.jpg";
import { SiteLayout, PageHero, Section } from "@/components/site/SiteLayout";
import { CompletedWork } from "@/components/site/CompletedWork";
import { CallNowButton, QuoteButton } from "@/components/site/cta";
import { BUSINESS, SERVICES } from "@/lib/business";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Sun_Era Solar Solutions | Solar Installer in Niphad" },
      {
        name: "description",
        content:
          "Sun_Era Solar Solutions provides on-grid and off-grid solar systems, solar street lights and house wiring from Niphad, Nashik district, Maharashtra.",
      },
      { property: "og:title", content: "About Sun_Era Solar Solutions" },
      {
        property: "og:description",
        content: "Solar systems and electrical work for homes and businesses in Nashik district.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About us"
        title="Sun_Era Solar Solutions"
        intro="We supply and install solar energy systems for homes and businesses, and also carry out house wiring as an electrical service."
      />

      <Section title="What we offer">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <ul className="space-y-5">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <h3 className="font-display text-base font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.description}</p>
              </li>
            ))}
          </ul>
          <img
            src={installImage}
            alt="Technicians installing solar modules on a rooftop"
            loading="lazy"
            className="aspect-4/3 w-full rounded-xl border border-border object-cover shadow-card"
          />
        </div>
      </Section>

      <Section tone="muted" eyebrow="Completed work" title="Installations by our team">
        <CompletedWork />
      </Section>

      <Section title="Where we are">
        <address className="not-italic text-muted-foreground">
          {BUSINESS.addressOneLine}
        </address>
        <div className="mt-7 flex flex-wrap gap-3">
          <CallNowButton />
          <QuoteButton />
        </div>
      </Section>
    </SiteLayout>
  );
}
