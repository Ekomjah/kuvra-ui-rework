import { describe, expect, it } from "vitest";
import {
  BUNDLE,
  SUITES,
  bundleSaving,
  formatNaira,
  maxYearlySavingPercent,
  yearlySaving,
} from "@/lib/suites";

/**
 * Ticket B invariants (audit §3.4): the live bundle cost MORE than the
 * sum of its parts while claiming to be the best value, and the
 * "Save up to 17%" headline was hand-written and matched nothing.
 */
describe("pricing source of truth (Ticket B)", () => {
  it("every yearly price beats 12× monthly, with a sane saving", () => {
    for (const suite of SUITES) {
      const saving = yearlySaving(suite);
      expect(saving.amount).toBeGreaterThan(0);
      expect(saving.amount).toBeLessThan(suite.monthlyPrice * 12);
    }
    expect(yearlySaving(BUNDLE).amount).toBeGreaterThan(0);
  });

  it("bundle is cheaper than buying suites separately, both periods", () => {
    expect(bundleSaving("monthly").amount).toBeGreaterThan(0);
    expect(bundleSaving("yearly").amount).toBeGreaterThan(0);
    const separateMonthly = SUITES.reduce((n, s) => n + s.monthlyPrice, 0);
    expect(BUNDLE.monthlyPrice).toBeLessThan(separateMonthly);
  });

  it("headline saving is computed and matches the data", () => {
    const computed = Math.max(
      ...SUITES.map((s) => yearlySaving(s).percent),
      bundleSaving("yearly").percent,
    );
    expect(maxYearlySavingPercent()).toBeCloseTo(computed, 5);
    // Finance saves 12.5%, the ₦5,000 suites save 16.7% → "up to 17%".
    expect(Math.round(maxYearlySavingPercent())).toBe(17);
  });

  it("module counts are the data (Finance 8, HR 14 as on live /pricing)", () => {
    expect(SUITES).toHaveLength(4);
    expect(SUITES.find((s) => s.id === "finance")?.modules).toHaveLength(8);
    expect(SUITES.find((s) => s.id === "team")?.modules).toHaveLength(14);
  });

  it("formats naira with grouping", () => {
    expect(formatNaira(42000)).toBe("₦42,000");
  });
});
