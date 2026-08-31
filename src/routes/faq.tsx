import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { SiteLayout, PageHero, Section } from "@/components/site/SiteLayout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CallNowButton, QuoteButton } from "@/components/site/cta";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Solar FAQ | Sun_Era Solar Solutions, Nashik" },
      {
        name: "description",
        content:
          "Answers to common questions about on-grid and off-grid solar systems, subsidy, net metering, warranty and installation from Sun_Era Solar Solutions.",
      },
      { property: "og:title", content: "Solar FAQ | Sun_Era Solar Solutions" },
      {
        property: "og:description",
        content: "Common questions about solar systems, subsidy, warranty and installation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Faq,
});

type FaqRow = {
  id: string;
  question: string;
  answer: string;
  question_mr: string | null;
  answer_mr: string | null;
};

function Faq() {
  const { lang, t } = useLang();
  const { data, isLoading } = useQuery({
    queryKey: ["faq", "active"],
    queryFn: async (): Promise<FaqRow[]> => {
      const { data, error } = await supabase
        .from("faq")
        .select("id,question,answer,question_mr,answer_mr")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });

  return (
    <SiteLayout>
      <PageHero eyebrow={t("faq.eyebrow")} title={t("faq.title")} intro={t("faq.intro")} />

      <Section>
        {isLoading ? (
          <p className="text-sm text-muted-foreground">{t("faq.loading")}</p>
        ) : !data || data.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t("faq.empty")}</p>
        ) : (
          <Accordion type="single" collapsible className="max-w-3xl">
            {data.map((row) => {
              const q = lang === "mr" && row.question_mr ? row.question_mr : row.question;
              const a = lang === "mr" && row.answer_mr ? row.answer_mr : row.answer;
              return (
                <AccordionItem key={row.id} value={row.id}>
                  <AccordionTrigger className="text-left font-display text-base font-semibold">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm whitespace-pre-line text-muted-foreground">
                    {a}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        )}

        <div className="mt-10 flex flex-wrap gap-3">
          <QuoteButton />
          <CallNowButton tone="outline" />
        </div>
      </Section>
    </SiteLayout>
  );
}
