import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import WhtCalculatorPage from "@/app/tools/wht-calculator/page";
import { WHT_CATEGORIES, calculateWht } from "@/lib/calculators";

afterEach(cleanup);

describe("WHT calculator (stretch feature)", () => {
  it("guide's worked example: ₦100,000 − 10% = ₦90,000 net", () => {
    expect(calculateWht(100000, 10)).toEqual({ gross: 100000, tax: 10000, net: 90000 });
    expect(calculateWht(1000000, 10).net).toBe(900000);
    expect(calculateWht(1000000, 5).tax).toBe(50000);
  });

  it("preset categories match the guide's commonly-withheld-at-10% list", () => {
    const presets = WHT_CATEGORIES.filter((c) => c.rate !== null);
    expect(presets.length).toBeGreaterThan(0);
    expect(presets.every((c) => c.rate === 10)).toBe(true);
    // Construction/supply-of-goods are lower-rate: custom, not a guessed preset.
    expect(WHT_CATEGORIES.find((c) => c.id === "custom")?.rate).toBeNull();
  });

  it("page computes by default and rejects negative input inline", () => {
    render(<WhtCalculatorPage />);
    // Default example from the guide is on screen.
    expect(screen.getByText(/10,000\.00/)).toBeTruthy();
    expect(screen.getByText(/90,000\.00/)).toBeTruthy();

    fireEvent.change(screen.getByLabelText(/Gross amount/), {
      target: { value: "-5000" },
    });
    expect(screen.getByText(/can't be negative/)).toBeTruthy();
    expect(screen.queryByText(/90,000\.00/)).toBeNull();
  });
});
