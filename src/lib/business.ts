/**
 * Verified Sun_Era Solar Solutions business information.
 * Only information supplied by the business owner lives here.
 * Never add invented history, statistics, testimonials or certifications.
 */

export const BUSINESS = {
  name: "Sun_Era Solar Solutions",
  phoneDial: "+917887777112",
  phoneDisplay: "+91 78877 77112",
  whatsapp: "917887777112",
  email: "sunera7524@gmail.com",
  address: {
    line1: "Yogeshwar Building",
    line2: "Sangram Gali",
    city: "Niphad",
    district: "Nashik",
    state: "Maharashtra",
    pincode: "422303",
  },
  addressOneLine:
    "Yogeshwar Building, Sangram Gali, Niphad, Nashik, Maharashtra – 422303",
  instagramHandle: "sun_era_solar_solutions",
  instagramUrl: "https://www.instagram.com/sun_era_solar_solutions/",
} as const;

export const WHATSAPP_PREFILL =
  "Hello Sun_Era Solar Solutions, I am interested in solar solutions. I would like to know more about your services.";

export const whatsappUrl = (message: string = WHATSAPP_PREFILL) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;

export const SERVICES = [
  {
    slug: "on-grid",
    title: "On-Grid Solar",
    short: "Grid-tied rooftop solar",
    description:
      "A grid-tied solar system works alongside your electricity supply. Solar energy generated during the day is used in your premises, and the system is connected to the utility grid through a net meter. On-grid systems do not include battery storage.",
  },
  {
    slug: "off-grid",
    title: "Off-Grid Solar",
    short: "Independent solar with storage",
    description:
      "An off-grid solar system operates independently of the electricity grid and uses battery storage, so stored solar energy can be used when the sun is not available. System sizing depends on your specific requirement.",
  },
  {
    slug: "street-lights",
    title: "Solar Street Lights",
    short: "Standalone outdoor lighting",
    description:
      "Solar street lights are a standalone solution for roads, societies, campuses and outdoor areas. Each pole carries its own solar panel and LED luminaire.",
  },
  {
    slug: "house-wiring",
    title: "House Wiring",
    short: "Professional electrical wiring",
    description:
      "Sun_Era also carries out house wiring as a separate electrical service, delivered with proper materials and professional workmanship.",
  },
] as const;

export const SOLAR_COMPONENTS = [
  {
    name: "PV Module / Panel",
    description: "Converts sunlight into DC electricity.",
  },
  {
    name: "Module Mounting Structure",
    description: "Holds the modules securely at the required orientation.",
  },
  { name: "Cables", description: "Carry DC and AC power between components." },
  {
    name: "AC Distribution Box",
    description: "Protection and isolation on the AC side of the system.",
  },
  {
    name: "DC Distribution Box",
    description: "Protection and isolation on the DC side of the system.",
  },
  {
    name: "Solar Grid-Tied Inverter",
    description: "Converts DC from the modules into usable AC power.",
  },
  {
    name: "Earthing System",
    description: "Provides an earth path for equipment safety.",
  },
  {
    name: "Net Meter",
    description: "Records energy exchanged with the utility grid.",
  },
  {
    name: "Lightning Arrestor",
    description: "Provides protection against lightning strikes.",
  },
] as const;

export const QUALITY_POINTS = [
  "Tier-1 solar modules",
  "MonoPERC half-cut technology",
  "Manufacturer warranty",
  "Performance warranty",
  "High-efficiency modules",
  "Global OEM inverter options",
  "Real-time monitoring",
  "Quality mounting structures",
  "Maintenance accessibility",
] as const;

export const PROPOSAL_3KW = {
  label: "Based on the supplied 2026–27 proposal",
  panels: {
    watt: "540W",
    quantity: "6",
    type: "Mono Bi-Facial",
    options: "Adani / Waaree / Vikram",
  },
  inverter: {
    capacity: "3KW",
    quantity: "1",
    phase: "Single Phase",
    options: "Growatt / Polycab / V-Sole",
  },
  price: [
    { label: "System Price", value: "₹1,83,000" },
    { label: "GST", value: "₹21,960" },
    { label: "System Total", value: "₹2,04,960", emphasis: true },
    { label: "Net Meter Licensing Charges", value: "₹10,000" },
    { label: "Cost to Customer", value: "₹2,14,960", emphasis: true },
    { label: "Listed MNRE Subsidy", value: "₹78,000" },
    {
      label: "Effective Price After Listed Subsidy",
      value: "₹1,36,960",
      emphasis: true,
    },
  ],
  priceDisclaimer:
    "Pricing and subsidy information is based on the supplied proposal and may change. Please contact Sun_Era Solar Solutions to confirm the latest quotation, eligibility and applicable subsidy.",
  payment: [
    { pct: "20%", when: "Advance at the time of Order" },
    { pct: "70%", when: "On Material Readiness" },
    { pct: "5%", when: "On Complete Installation" },
    { pct: "5%", when: "On Net Meter Installation by DISCOM" },
  ],
  paymentMode: "Account Payee Cheque / Online",
  paymentNote: "Payment terms stated in the supplied proposal.",
  warranty: [
    { item: "Panel Warranty", value: "12 Years / 30 Years" },
    { item: "Inverter Product Warranty", value: "7 Years" },
  ],
} as const;

export const PROPOSAL_PRICING_SETTING_KEY = "proposal_3kw_pricing";
export type ProposalPricing = {
  systemPrice: number;
  gst: number;
  licensing: number;
  subsidy: number;
};
export const DEFAULT_PROPOSAL_PRICING: ProposalPricing = {
  systemPrice: 183000,
  gst: 21960,
  licensing: 10000,
  subsidy: 78000,
};

export function calculateProposalPricing(pricing: ProposalPricing) {
  const systemTotal = pricing.systemPrice + pricing.gst;
  const customerTotal = systemTotal + pricing.licensing;
  return {
    systemTotal,
    customerTotal,
    afterSubsidy: Math.max(customerTotal - pricing.subsidy, 0),
  };
}

export const canDeleteQuotationRequest = (status: string) => status === "Closed";

export function parseProposalPricing(value: string | null | undefined): ProposalPricing | null {
  if (!value) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    if (typeof parsed !== "object" || parsed === null) return null;
    const pricing = parsed as Partial<ProposalPricing>;
    const values = [pricing.systemPrice, pricing.gst, pricing.licensing, pricing.subsidy];
    if (!values.every((amount) => typeof amount === "number" && Number.isFinite(amount) && amount >= 0)) {
      return null;
    }
    return {
      systemPrice: pricing.systemPrice as number,
      gst: pricing.gst as number,
      licensing: pricing.licensing as number,
      subsidy: pricing.subsidy as number,
    };
  } catch {
    return null;
  }
}

export const PROPERTY_TYPES = ["Residential", "Commercial", "Industrial"] as const;

export const SERVICE_OPTIONS = [
  "On-Grid Solar",
  "Off-Grid Solar",
  "Solar Street Lights",
  "House Wiring",
  "Other",
] as const;

export const PRIVACY_NOTICE =
  "Your information will be used to respond to your enquiry and provide the requested service.";

export const GENERIC_ERROR =
  "Something went wrong. Please try again or contact Sun_Era directly.";

export const CHATBOT_ERROR =
  "Sun_Era Assistant is temporarily unavailable. Please contact our team directly.";

export const NO_INFO_REPLY =
  "I don't have that information in the current Sun_Era Solar Solutions knowledge base. Please contact our team for confirmation.";
