import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  calculateProposalPricing,
  canDeleteQuotationRequest,
  DEFAULT_PROPOSAL_PRICING,
} from "./business";

describe("verified 3KW proposal pricing", () => {
  it("preserves the supplied customer total and listed-subsidy price", () => {
    assert.deepEqual(calculateProposalPricing(DEFAULT_PROPOSAL_PRICING), {
      systemTotal: 204960,
      customerTotal: 214960,
      afterSubsidy: 136960,
    });
  });
});

describe("closed request deletion rule", () => {
  it("allows deletion only for requests marked Closed", () => {
    assert.equal(canDeleteQuotationRequest("Closed"), true);
    assert.equal(canDeleteQuotationRequest("New"), false);
    assert.equal(canDeleteQuotationRequest("Quoted"), false);
  });
});