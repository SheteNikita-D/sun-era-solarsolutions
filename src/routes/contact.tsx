import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";

import { SiteLayout, PageHero, Section } from "@/components/site/SiteLayout";
import { QuotationForm } from "@/components/site/QuotationForm";
import {
  CallNowButton,
  MessageUsButton,
  EmailUsButton,
} from "@/components/site/cta";
import { BUSINESS } from "@/lib/business";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Sun_Era Solar Solutions | Niphad, Nashik" },
      {
        name: "description",
        content:
          "Call +91 78877 77112, message on WhatsApp or email sunera7524@gmail.com. Visit us at Yogeshwar Building, Sangram Gali, Niphad, Nashik – 422303.",
      },
      { property: "og:title", content: "Contact Sun_Era Solar Solutions" },
      {
        property: "og:description",
        content: "Phone, WhatsApp, email and address for Sun_Era Solar Solutions in Niphad, Nashik.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { t } = useLang();
  return (
    <SiteLayout>
      <PageHero
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        intro={t("contact.intro")}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6 shadow-card">
              <h2 className="flex items-center gap-2 font-display text-base font-semibold">
                <MapPin className="size-4 text-primary" aria-hidden="true" />
                {t("contact.address")}
              </h2>
              <address className="mt-3 text-sm leading-relaxed text-muted-foreground not-italic">
                {BUSINESS.address.line1}
                <br />
                {BUSINESS.address.line2}
                <br />
                {BUSINESS.address.city}, {BUSINESS.address.district}
                <br />
                {BUSINESS.address.state} – {BUSINESS.address.pincode}
              </address>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-card">
              <h2 className="flex items-center gap-2 font-display text-base font-semibold">
                <Phone className="size-4 text-primary" aria-hidden="true" />
                {t("contact.phone")}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">{BUSINESS.phoneDisplay}</p>
              <h2 className="mt-6 flex items-center gap-2 font-display text-base font-semibold">
                <Mail className="size-4 text-primary" aria-hidden="true" />
                {t("contact.emailLabel")}
              </h2>
              <p className="mt-3 text-sm break-all text-muted-foreground">{BUSINESS.email}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <CallNowButton />
                <MessageUsButton />
                <EmailUsButton />
              </div>
              <p className="mt-4 text-xs text-muted-foreground">{t("contact.hoursNote")}</p>
            </div>
          </div>

          <div id="quote">
            <h2 className="font-display text-xl font-bold md:text-2xl">{t("quote.title")}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t("quote.intro")}</p>
            <div className="mt-6">
              <QuotationForm />
            </div>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
