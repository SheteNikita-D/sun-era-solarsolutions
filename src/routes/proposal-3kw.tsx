import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

import { SiteLayout, PageHero, Section } from "@/components/site/SiteLayout";
import { CallNowButton, QuoteButton } from "@/components/site/cta";
import {
  DEFAULT_PROPOSAL_PRICING,
  parseProposalPricing,
  PROPOSAL_3KW,
  PROPOSAL_PRICING_SETTING_KEY,
} from "@/lib/business";
import { formatINR } from "@/lib/admin";

export const Route = createFileRoute("/proposal-3kw")({
  head: () => ({
    meta: [
      { title: "3KW Solar System Proposal | Sun_Era Solar Solutions" },
      {
        name: "description",
        content:
          "Indicative 3KW rooftop solar proposal: 6 x 540W bi-facial modules, 3KW single-phase inverter, pricing, payment schedule and warranty details.",
      },
      { property: "og:title", content: "3KW Solar System Proposal" },
      {
        property: "og:description",
        content: "Modules, inverter, pricing, payment terms and warranties for a 3KW system.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Proposal,
});

function Proposal() {
  const p = PROPOSAL_3KW;
  const pricing = useQuery({
    queryKey: ["proposal-pricing", PROPOSAL_PRICING_SETTING_KEY],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", PROPOSAL_PRICING_SETTING_KEY)
        .maybeSingle();
      if (error) throw error;
      return parseProposalPricing(data?.value) ?? DEFAULT_PROPOSAL_PRICING;
    },
  });
  const currentPrices = pricing.data ?? DEFAULT_PROPOSAL_PRICING;
  const systemTotal = currentPrices.systemPrice + currentPrices.gst;
  const customerTotal = systemTotal + currentPrices.licensing;
  const priceRows = [
    { label: "System Price", value: currentPrices.systemPrice },
    { label: "GST", value: currentPrices.gst },
    { label: "System Total", value: systemTotal, emphasis: true },
    { label: "Net Meter Licensing Charges", value: currentPrices.licensing },
    { label: "Cost to Customer", value: customerTotal, emphasis: true },
    { label: "Listed MNRE Subsidy", value: currentPrices.subsidy },
    { label: "Effective Price After Listed Subsidy", value: Math.max(customerTotal - currentPrices.subsidy, 0), emphasis: true },
  ];
  return (
    <SiteLayout>
      <PageHero
        eyebrow="3KW proposal"
        title="3KW rooftop solar system"
        intro={p.label}
      />

      <Section title="System specification">
        <div className="grid gap-6 md:grid-cols-2">
          <dl className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-display text-base font-semibold">Solar modules</h3>
            <div className="mt-4 space-y-2 text-sm">
              <Row label="Rating" value={p.panels.watt} />
              <Row label="Quantity" value={p.panels.quantity} />
              <Row label="Type" value={p.panels.type} />
              <Row label="Make options" value={p.panels.options} />
            </div>
          </dl>
          <dl className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-display text-base font-semibold">Inverter</h3>
            <div className="mt-4 space-y-2 text-sm">
              <Row label="Capacity" value={p.inverter.capacity} />
              <Row label="Quantity" value={p.inverter.quantity} />
              <Row label="Phase" value={p.inverter.phase} />
              <Row label="Make options" value={p.inverter.options} />
            </div>
          </dl>
        </div>
      </Section>

      <Section tone="muted" title="Pricing">
        <ul className="max-w-xl divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {priceRows.map((row) => (
            <li
              key={row.label}
              className={`flex items-center justify-between gap-4 px-5 py-3.5 text-sm ${
                row.emphasis ? "font-semibold text-foreground" : ""
              }`}
            >
              <span className={row.emphasis ? "" : "text-muted-foreground"}>
                {row.label}
              </span>
              <span className="font-display">{formatINR(row.value)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-2xl text-sm text-muted-foreground">{p.priceDisclaimer}</p>
      </Section>

      <Section title="Payment terms">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.payment.map((row) => (
            <li key={row.pct} className="rounded-lg border border-border bg-card p-5">
              <p className="font-display text-2xl font-bold text-primary">{row.pct}</p>
              <p className="mt-1.5 text-sm text-muted-foreground">{row.when}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted-foreground">
          Payment mode: {p.paymentMode}. {p.paymentNote}
        </p>
      </Section>

      <Section tone="muted" title="Warranty">
        <ul className="max-w-xl divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {p.warranty.map((row) => (
            <li key={row.item} className="flex justify-between gap-4 px-5 py-3.5 text-sm">
              <span className="text-muted-foreground">{row.item}</span>
              <span className="font-display font-semibold">{row.value}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <QuoteButton size="lg" />
          <CallNowButton size="lg" tone="outline" />
        </div>
      </Section>
    </SiteLayout>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}
