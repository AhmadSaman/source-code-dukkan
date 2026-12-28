import { describe, it, expect } from "vitest";
import { applyDiscounts, Discount, DiscountError } from "./applyDiscount";

const catalog: Discount[] = [
  { code: "EID10", kind: "percent", value: 10, expiresAt: "2026-12-31" },
  { code: "WELCOME", kind: "fixed", value: 25000, minTotalIqd: 100000 },
];

const midDecember = new Date("2026-12-15T12:00:00Z");

describe("applyDiscounts", () => {
  it("applies a percent code", () => {
    expect(applyDiscounts(200000, ["EID10"], catalog, midDecember)).toBe(180000);
  });

  it("applies a fixed code", () => {
    expect(applyDiscounts(200000, ["WELCOME"], catalog, midDecember)).toBe(175000);
  });

  it("rejects an unknown code", () => {
    expect(() => applyDiscounts(200000, ["FREE"], catalog, midDecember)).toThrow(
      DiscountError
    );
  });

  it("rejects an expired code", () => {
    const january = new Date("2027-01-02T12:00:00Z");
    expect(() => applyDiscounts(200000, ["EID10"], catalog, january)).toThrow(
      DiscountError
    );
  });

  // ---------------------------------------------------------------
  // YOUR TESTS: add your three unusual inputs below.
  // Example ideas: the same code twice, two codes in a different
  // order, a small cart, or the last day of a code.
  // ---------------------------------------------------------------
  it.todo("my unusual input 1");
  it.todo("my unusual input 2");
  it.todo("my unusual input 3");

  // Spec: specs/safe-discount-codes.md, one test per table row.
  it("spec row 1: EID10 on 200,000 gives 180,000", () => {
    expect(applyDiscounts(200000, ["EID10"], catalog, midDecember)).toBe(180000);
  });

  it("spec row 2: the same code twice is rejected", () => {
    expect(() =>
      applyDiscounts(200000, ["EID10", "EID10"], catalog, midDecember)
    ).toThrow(new DiscountError("You can use only one code per order"));
  });

  it("spec row 3: case and surrounding spaces do not matter", () => {
    expect(applyDiscounts(200000, [" eid10 "], catalog, midDecember)).toBe(180000);
  });

  it("spec row 4: a code works on its last day until midnight in Iraq", () => {
    const lastDayLateUtc = new Date("2026-12-31T20:59:00Z"); // 23:59 in Iraq
    expect(applyDiscounts(200000, ["EID10"], catalog, lastDayLateUtc)).toBe(180000);
  });

  it("spec row 5: a code stops at midnight in Iraq after its last day", () => {
    const iraqMidnight = new Date("2026-12-31T21:00:00Z"); // 00:00 on 1 Jan in Iraq
    expect(() => applyDiscounts(200000, ["EID10"], catalog, iraqMidnight)).toThrow(
      DiscountError
    );
  });

  it("spec row 6: a discount bigger than the total makes it 0", () => {
    const bigFixed: Discount[] = [{ code: "BIG", kind: "fixed", value: 25000 }];
    expect(applyDiscounts(10000, ["BIG"], bigFixed, midDecember)).toBe(0);
  });

  it("spec rule 5: with no codes the total does not change", () => {
    expect(applyDiscounts(200000, [], catalog, midDecember)).toBe(200000);
  });

  it("spec rule 1: two different codes are rejected", () => {
    expect(() =>
      applyDiscounts(200000, ["EID10", "WELCOME"], catalog, midDecember)
    ).toThrow(new DiscountError("You can use only one code per order"));
  });

  it("spec rule 6: half a dinar rounds up", () => {
    expect(applyDiscounts(12345, ["EID10"], catalog, midDecember)).toBe(11111); // 11,110.5
  });
});
