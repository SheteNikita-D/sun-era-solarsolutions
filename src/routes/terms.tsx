import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout, PageHero, Section } from "@/components/site/SiteLayout";
import { BUSINESS } from "@/lib/business";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Sun_Era Solar Solutions" },
      {
        name: "description",
        content:
          "Terms for using the Sun_Era Solar Solutions website, including how pricing, subsidy information and quotations are provided.",
      },
      { property: "og:title", content: "Terms & Conditions | Sun_Era Solar Solutions" },
      {
        property: "og:description",
        content: "Website terms, quotation validity and pricing information.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
});

function Terms() {
  const { t } = useLang();
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title={t("terms.title")} />
      <Section>
        <div className="max-w-3xl space-y-6 text-sm leading-relaxed text-muted-foreground">
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Website information
            </h2>
            <p className="mt-2">
              Content on this website describes the services and system components offered by
              Sun_Era Solar Solutions. It is provided for information and does not by itself form
              a contract.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Pricing and subsidy
            </h2>
            <p className="mt-2">
              Prices, payment terms and subsidy figures shown on this website are taken from the
              proposal supplied by the business and may change. Applicable subsidy depends on
              government scheme rules and eligibility. Please contact us to confirm the current
              quotation for your site.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">Quotations</h2>
            <p className="mt-2">
              A quotation is prepared from the requirement you share. Final scope, capacity and
              cost are confirmed in writing after a site assessment.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Warranty and service
            </h2>
            <p className="mt-2">
              Warranty terms are those stated by the equipment manufacturers and in the proposal
              issued to you. Nothing on this website extends or replaces those terms.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">Contact</h2>
            <p className="mt-2">
              Questions about these terms: {BUSINESS.email} or {BUSINESS.phoneDisplay}.
            </p>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
