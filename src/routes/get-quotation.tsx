import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout, PageHero, Section } from "@/components/site/SiteLayout";
import { QuotationForm } from "@/components/site/QuotationForm";
import { CallNowButton, MessageUsButton } from "@/components/site/cta";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/get-quotation")({
  head: () => ({
    meta: [
      { title: "Get a Solar Quotation | Sun_Era Solar Solutions" },
      {
        name: "description",
        content:
          "Send your solar requirement — capacity in kW, customer type and address — and Sun_Era Solar Solutions will prepare a quotation for your site in Nashik.",
      },
      { property: "og:title", content: "Get a Solar Quotation | Sun_Era Solar Solutions" },
      {
        property: "og:description",
        content: "Share your solar requirement and receive a quotation from our team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GetQuotation,
});

function GetQuotation() {
  const { t } = useLang();
  return (
    <SiteLayout>
      <PageHero eyebrow={t("quote.eyebrow")} title={t("quote.title")} intro={t("quote.intro")} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <QuotationForm />
          <div className="rounded-xl border border-border bg-secondary/50 p-6">
            <h2 className="font-display text-lg font-semibold">{t("contact.hoursNote")}</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <CallNowButton />
              <MessageUsButton />
            </div>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
