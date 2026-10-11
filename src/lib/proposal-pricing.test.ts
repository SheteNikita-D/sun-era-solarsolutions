import { describe, expect, it } from "bun:test";
import { calculateProposalPricing, DEFAULT_PROPOSAL_PRICING } from "./business";

describe("verified 3KW proposal pricing", () => {
  it("preserves the supplied customer total and listed-subsidy price", () => {
    expect(calculateProposalPricing(DEFAULT_PROPOSAL_PRICING)).toEqual({
      systemTotal: 204960,
      customerTotal: 214960,
      afterSubsidy: 136960,
    });
  });
});