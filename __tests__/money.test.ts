import { describe, expect, it } from "vitest";
import { calculatePaye, calculateVat } from "@/lib/calculators";
import { parseAmountInput, parseRateInput } from "@/lib/money";

/** Ticket D: exact live-site corruption cases from the audit (§3.14). */
describe("money parsers (Ticket D)", () => {
  it("rejects negatives instead of flipping them positive", () => {
    expect(parseAmountInput("-500")).toMatchObject({ ok: false });
    expect(parseAmountInput("-100000", "Basic salary")).toMatchObject({ ok: false });
    expect(parseRateInput("-10")).toMatchObject({ ok: false });
  });

  it("rejects text and empty input instead of becoming ₦0", () => {
    expect(parseAmountInput("abc")).toMatchObject({ ok: false });
    expect(parseAmountInput("")).toMatchObject({ ok: false });
    expect(parseRateInput("abc")).toMatchObject({ ok: false });
  });

  it("rejects rates above 100%", () => {
    expect(parseRateInput("150")).toMatchObject({ ok: false });
  });

  it("accepts grouped amounts, ₦ prefix and decimals", () => {
    expect(parseAmountInput("1,000")).toEqual({ ok: true, value: 1000 });
    expect(parseAmountInput("₦300,000")).toEqual({ ok: true, value: 300000 });
    expect(parseRateInput("7.5")).toEqual({ ok: true, value: 7.5 });
    expect(parseRateInput("7.5%")).toEqual({ ok: true, value: 7.5 });
  });
});

describe("calculator maths (worked examples from the live pages)", () => {
  it("VAT add/remove round-trips (live worked example: 300 @20% → 250 + 50)", () => {
    expect(calculateVat("add", 250, 20)).toEqual({ before: 250, vat: 50, total: 300 });
    const removed = calculateVat("remove", 300, 20);
    expect(removed.before).toBeCloseTo(250, 2);
    expect(removed.vat).toBeCloseTo(50, 2);
  });

  it("VAT Nigeria default: 1000 @7.5% → 1075", () => {
    expect(calculateVat("add", 1000, 7.5)).toEqual({ before: 1000, vat: 75, total: 1075 });
  });

  it("PAYE worked example: 300k/150k/50k + ₦1.2m rent → ₦60,350/mo, ₦392,150 take-home", () => {
    const r = calculatePaye({
      basic: 300_000,
      housing: 150_000,
      transport: 50_000,
      other: 0,
      annualRent: 1_200_000,
      contributesPension: true,
      contributesNhf: true,
    });
    expect(r.payeMonthly).toBeCloseTo(60_350, 2);
    expect(r.takeHome).toBeCloseTo(392_150, 2);
    expect(r.effectiveRate).toBeCloseTo(12.07, 1);
  });

  it("PAYE: opting out of pension raises taxable income (and PAYE)", () => {
    const base = {
      basic: 300_000,
      housing: 150_000,
      transport: 50_000,
      other: 0,
      annualRent: 1_200_000,
      contributesNhf: true,
    };
    const withPension = calculatePaye({ ...base, contributesPension: true });
    const without = calculatePaye({ ...base, contributesPension: false });
    expect(without.payeMonthly).toBeGreaterThan(withPension.payeMonthly);
  });
});
