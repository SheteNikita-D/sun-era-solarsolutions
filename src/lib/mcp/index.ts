import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listQuotationRequests from "./tools/list-quotation-requests";
import listLeads from "./tools/list-leads";
import listFaqs from "./tools/list-faqs";

const projectRef = import.meta.env["VITE_SUPABASE_PROJECT_ID"] ?? "project-ref-unset";

export default defineMcp({
  name: "sunera-portal",
  title: "SunEra Portal",
  version: "0.1.0",
  instructions:
    "Tools for Sun_Era Solar Solutions staff: read quotation requests, customer enquiries and FAQs. Data access follows the signed-in account's staff permissions.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listQuotationRequests, listLeads, listFaqs],
});
