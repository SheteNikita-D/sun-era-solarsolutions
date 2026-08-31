import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";

import { SiteLayout, PageHero, Section } from "@/components/site/SiteLayout";
import { ProjectGallery } from "@/components/site/ProjectGallery";
import { QuoteButton, CallNowButton } from "@/components/site/cta";
import { useLang } from "@/lib/lang";
import { TRUST_POINTS } from "@/lib/translations";

export const Route = createFileRoute("/why-choose-us")({
  head: () => ({
    meta: [
      { title: "Why Choose Sun_Era Solar Solutions | Nashik Solar Installer" },
      {
        name: "description",
        content:
          "Tier-1 MonoPERC modules, global OEM inverters, manufacturer and performance warranty, real-time monitoring and clear written information from Sun_Era Solar Solutions.",
      },
      { property: "og:title", content: "Why Choose Sun_Era Solar Solutions" },
      {
        property: "og:description",
        content: "Quality components, documented warranties and completed installations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WhyChooseUs,
});

function WhyChooseUs() {
  const { lang, t } = useLang();
  return (
    <SiteLayout>
      <PageHero eyebrow={t("why.eyebrow")} title={t("why.title")} intro={t("why.intro")} />

      <Section title={t("why.trustTitle")}>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST_POINTS.map((point) => {
            const copy = point[lang];
            return (
              <li
                key={point.key}
                className="rounded-xl border border-border bg-card p-6 shadow-card"
              >
                <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-primary">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold">{copy.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{copy.body}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="muted" title={t("why.workTitle")} intro={t("why.workIntro")}>
        <ProjectGallery />
        <div className="mt-10 flex flex-wrap gap-3">
          <QuoteButton />
          <CallNowButton tone="outline" />
        </div>
      </Section>
    </SiteLayout>
  );
}
