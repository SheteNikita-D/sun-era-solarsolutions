import { createFileRoute } from "@tanstack/react-router";
import { Sun, BatteryCharging, Lightbulb, Cable, Check } from "lucide-react";

import heroImage from "@/assets/hero-solar.jpg";
import { SiteLayout, Section } from "@/components/site/SiteLayout";
import { CompletedWork } from "@/components/site/CompletedWork";
import { CallNowButton, MessageUsButton, QuoteButton } from "@/components/site/cta";
import { BUSINESS, SERVICES, QUALITY_POINTS } from "@/lib/business";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sun_Era Solar Solutions | Solar Systems in Niphad, Nashik" },
      {
        name: "description",
        content:
          "On-grid and off-grid solar systems, solar street lights and house wiring in Niphad, Nashik. See completed installations and request a quote from Sun_Era Solar Solutions.",
      },
      { property: "og:title", content: "Sun_Era Solar Solutions | Solar Systems in Nashik" },
      {
        property: "og:description",
        content:
          "Solar solutions for homes and businesses in Niphad and Nashik — on-grid, off-grid, street lights and house wiring.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICE_ICONS = {
  "on-grid": Sun,
  "off-grid": BatteryCharging,
  "street-lights": Lightbulb,
  "house-wiring": Cable,
} as const;

function Index() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden border-b border-border">
        <img
          src={heroImage}
          alt="Rooftop solar installation under clear skies"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="container-page relative py-20 text-charcoal-foreground md:py-28">
          <p className="eyebrow text-gold">Niphad · Nashik · Maharashtra</p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold text-balance md:text-5xl">
            Solar systems installed with quality components and professional workmanship
          </h1>
          <p className="mt-5 max-w-2xl text-base text-charcoal-foreground/80 md:text-lg">
            Sun_Era Solar Solutions designs and installs on-grid and off-grid solar systems,
            solar street lights and house wiring for homes and businesses.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <QuoteButton size="lg" />
            <CallNowButton size="lg" tone="primary" />
            <MessageUsButton size="lg" tone="ghostLight" />
          </div>
        </div>
      </section>

      <Section
        eyebrow="What we do"
        title="Our services"
        intro="Four core services, delivered end to end."
      >
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.slug];
            return (
              <li
                key={service.slug}
                className="rounded-xl border border-border bg-card p-6 shadow-card"
              >
                <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{service.short}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section
        id="completed-work"
        tone="muted"
        eyebrow="Completed work"
        title="Recent installations"
        intro="Photographs from solar systems commissioned by our team."
      >
        <CompletedWork />
      </Section>

      <Section eyebrow="Quality" title="What goes into every system">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUALITY_POINTS.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted">
        <div className="rounded-xl bg-primary p-8 text-primary-foreground md:p-12">
          <h2 className="font-display text-2xl font-bold md:text-3xl">
            Planning a solar system? Talk to us.
          </h2>
          <p className="mt-3 max-w-xl text-primary-foreground/80">
            Call {BUSINESS.phoneDisplay} or send us a message and our team will get back to you.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <CallNowButton tone="gold" size="lg" />
            <MessageUsButton tone="ghostLight" size="lg" />
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
