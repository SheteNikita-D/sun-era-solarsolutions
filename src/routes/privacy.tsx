import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout, PageHero, Section } from "@/components/site/SiteLayout";
import { BUSINESS } from "@/lib/business";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Sun_Era Solar Solutions" },
      {
        name: "description",
        content:
          "How Sun_Era Solar Solutions collects and uses enquiry details, and how website visits are measured anonymously without hidden tracking.",
      },
      { property: "og:title", content: "Privacy Policy | Sun_Era Solar Solutions" },
      {
        property: "og:description",
        content: "Our privacy-first approach to enquiry data and anonymous website analytics.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  const { t } = useLang();
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title={t("privacy.title")} />
      <Section>
        <div className="max-w-3xl space-y-6 text-sm leading-relaxed text-muted-foreground">
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Information we collect
            </h2>
            <p className="mt-2">
              We collect only the details you choose to submit in an enquiry or quotation form:
              name, mobile number, and optionally email, address, required capacity, consumer
              number and your message. We do not collect your email address or any personal
              detail silently in the background.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              How we use your information
            </h2>
            <p className="mt-2">
              Your details are used to respond to your enquiry, prepare a quotation and provide
              the requested service. They are visible only to authorised Sun_Era Solar Solutions
              staff and are never published on the website or sold.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Website analytics
            </h2>
            <p className="mt-2">
              We measure page views and button clicks using an anonymous session identifier
              stored in your browser for the current visit. We do not use advertising cookies,
              and we do not build profiles of individual visitors.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Solar assistant chat
            </h2>
            <p className="mt-2">
              Chat messages are stored with an anonymous session identifier so the assistant can
              follow the conversation, and are removed automatically after a retention period.
              Please do not share sensitive personal information in the chat.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">Your requests</h2>
            <p className="mt-2">
              To ask for a copy of your data or its deletion, contact us at {BUSINESS.email} or
              call {BUSINESS.phoneDisplay}. We will act on verified requests for the details we
              hold.
            </p>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
