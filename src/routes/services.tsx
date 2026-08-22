import { createFileRoute } from "@tanstack/react-router";

import streetLightImage from "@/assets/street-light.jpg";
import { SiteLayout, PageHero, Section } from "@/components/site/SiteLayout";
import { CallNowButton, MessageUsButton, QuoteButton } from "@/components/site/cta";
import { SERVICES } from "@/lib/business";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Solar Services | On-Grid, Off-Grid, Street Lights, Wiring" },
      {
        name: "description",
        content:
          "Sun_Era Solar Solutions services: on-grid solar, off-grid solar with battery storage, solar street lights and professional house wiring.",
      },
      { property: "og:title", content: "Solar Services by Sun_Era Solar Solutions" },
      {
        property: "og:description",
        content: "On-grid solar, off-grid solar, solar street lights and house wiring.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Services"
        title="Solar and electrical services"
        intro="Choose the system that matches your site and requirement. We will confirm sizing after understanding your needs."
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article
              key={s.slug}
              className="rounded-xl border border-border bg-card p-6 shadow-card"
            >
              <p className="eyebrow">{s.short}</p>
              <h2 className="mt-2 font-display text-xl font-semibold">{s.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{s.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="muted" title="Solar street lighting">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <img
            src={streetLightImage}
            alt="Solar street light pole with panel and LED luminaire"
            loading="lazy"
            className="aspect-4/3 w-full rounded-xl border border-border object-cover shadow-card"
          />
          <div>
            <p className="text-muted-foreground">
              Standalone poles for roads, societies, campuses and outdoor areas — each with its
              own solar panel and LED luminaire, so no grid cabling is required.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <QuoteButton />
              <CallNowButton tone="outline" />
              <MessageUsButton />
            </div>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
