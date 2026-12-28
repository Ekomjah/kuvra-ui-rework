/** Pure calculator maths, extracted from the live tools and unit-tested
 *  against the worked examples published on the pages themselves. */

export type VatMode = "add" | "remove";

export function calculateVat(mode: VatMode, amount: number, ratePercent: number) {
  const rate = ratePercent / 100;
  if (mode === "add") {
    const vat = amount * rate;
    return { before: amount, vat, total: amount + vat };
  }
  const before = amount / (1 + rate);
  return { before, vat: amount - before, total: amount };
}

/** 2026 Nigeria PAYE bands (annual taxable income), from the live tool. */
export const PAYE_BANDS: { upTo: number | null; rate: number; label: string }[] = [
  { upTo: 800_000, rate: 0, label: "First ₦800,000" },
  { upTo: 3_000_000, rate: 0.15, label: "Next ₦2,200,000 (to ₦3,000,000)" },
  { upTo: 12_000_000, rate: 0.18, label: "Next ₦9,000,000 (to ₦12,000,000)" },
  { upTo: 25_000_000, rate: 0.21, label: "Next ₦13,000,000 (to ₦25,000,000)" },
  { upTo: 50_000_000, rate: 0.23, label: "Next ₦25,000,000 (to ₦50,000,000)" },
  { upTo: null, rate: 0.25, label: "Above ₦50,000,000" },
];

export interface PayeInput {
  basic: number;
  housing: number;
  transport: number;
  other: number;
  annualRent: number;
  contributesPension: boolean;
  contributesNhf: boolean;
}

/**
 * WHT calculator (stretch feature). Categories follow Kuvra's own
 * guide ("Understanding Withholding Tax"): professional/consultancy/
 * management fees, rent and dividends are commonly withheld at 10%;
 * construction and supply of goods attract lower rates under the
 * schedule revised by the 2024 regulations, so those use the custom
 * rate field rather than a hard-coded guess.
 */
export interface WhtCategory {
  id: string;
  label: string;
  rate: number | null; // null = custom, user-entered
}

export const WHT_CATEGORIES: WhtCategory[] = [
  { id: "professional", label: "Professional / consultancy / management fees (10%)", rate: 10 },
  { id: "rent", label: "Rent (10%)", rate: 10 },
  { id: "dividends", label: "Dividends (10%)", rate: 10 },
  { id: "interest-royalties", label: "Interest & royalties (10%)", rate: 10 },
  { id: "custom", label: "Custom rate (e.g. construction / supply of goods)", rate: null },
];

export function calculateWht(gross: number, ratePercent: number) {
  const tax = gross * (ratePercent / 100);
  return { gross, tax, net: gross - tax };
}

export function calculatePaye(input: PayeInput) {
  const monthlyGross = input.basic + input.housing + input.transport + input.other;
  // Pension: 8% of (basic + housing + transport). NHF: 2.5% of basic.
  const pensionMonthly = input.contributesPension
    ? 0.08 * (input.basic + input.housing + input.transport)
    : 0;
  const nhfMonthly = input.contributesNhf ? 0.025 * input.basic : 0;
  const rentRelief = Math.min(0.2 * input.annualRent, 500_000);

  const annualTaxable = Math.max(
    0,
    monthlyGross * 12 - pensionMonthly * 12 - nhfMonthly * 12 - rentRelief,
  );

  let annualTax = 0;
  let lower = 0;
  for (const band of PAYE_BANDS) {
    const upper = band.upTo ?? Number.POSITIVE_INFINITY;
    if (annualTaxable <= lower) break;
    const inBand = Math.min(annualTaxable, upper) - lower;
    annualTax += inBand * band.rate;
    lower = upper;
  }

  const payeMonthly = annualTax / 12;
  const takeHome = monthlyGross - payeMonthly - pensionMonthly - nhfMonthly;
  const effectiveRate =
    monthlyGross > 0 ? (payeMonthly / monthlyGross) * 100 : 0;

  return {
    monthlyGross,
    pensionMonthly,
    nhfMonthly,
    rentRelief,
    annualTaxable,
    annualTax,
    payeMonthly,
    takeHome,
    effectiveRate,
  };
}
