import { createFileRoute } from "@tanstack/react-router";

import componentsImage from "@/assets/components-solar.jpg";
import { SiteLayout, PageHero, Section } from "@/components/site/SiteLayout";
import { QuoteButton, MessageUsButton } from "@/components/site/cta";
import { SOLAR_COMPONENTS } from "@/lib/business";

export const Route = createFileRoute("/solar-solutions")({
  head: () => ({
    meta: [
      { title: "Solar Solutions | System Components Explained" },
      {
        name: "description",
        content:
          "Understand every part of a rooftop solar system — PV modules, mounting structure, inverter, DC and AC distribution boxes, earthing, net meter and lightning arrestor.",
      },
      { property: "og:title", content: "Solar Solutions and System Components" },
      {
        property: "og:description",
        content: "The components that make up a Sun_Era rooftop solar installation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SolarSolutions,
});

function SolarSolutions() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Solar solutions"
        title="What makes up a solar system"
        intro="Every installation is built from these components, selected and installed for safe, reliable generation."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <ul className="grid gap-4 sm:grid-cols-2">
            {SOLAR_COMPONENTS.map((c) => (
              <li key={c.name} className="rounded-lg border border-border bg-card p-5">
                <h3 className="font-display text-sm font-semibold">{c.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{c.description}</p>
              </li>
            ))}
          </ul>
          <img
            src={componentsImage}
            alt="Solar system components including inverter and distribution boxes"
            loading="lazy"
            className="aspect-4/3 w-full rounded-xl border border-border object-cover shadow-card"
          />
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <QuoteButton />
          <MessageUsButton />
        </div>
      </Section>
    </SiteLayout>
  );
}
