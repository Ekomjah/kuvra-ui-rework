/**
 * Compare-page data. Ticket B/C: prices import from suites.ts (the
 * live QuickBooks page claimed ₦5,000 for Finance while /pricing said
 * ₦4,000), and win/tie counts are *computed* from the rows (the live
 * header claimed "7 categories where Kuvra wins" over a 6-item list).
 */

export interface CompareRow {
  feature: string;
  kuvra: string;
  competitor: string;
  winner: "kuvra" | "competitor" | "tie";
}

export interface Comparison {
  slug: string;
  suiteId: string;
  competitor: string;
  competitorBlurb: string;
  competitorPriceNote: string;
  rows: CompareRow[];
}

export const COMPARISONS: Comparison[] = [
  {
    slug: "quickbooks",
    suiteId: "finance",
    competitor: "QuickBooks",
    competitorBlurb:
      "The US-centric accounting incumbent — built for American small businesses, retrofitted for everywhere else.",
    competitorPriceNote: "$30–200/month plus add-ons",
    rows: [
      { feature: "Naira-native invoicing & VAT", kuvra: "Built-in", competitor: "Manual workaround", winner: "kuvra" },
      { feature: "FIRS-aligned tax reports", kuvra: "Included", competitor: "Not supported", winner: "kuvra" },
      { feature: "Nigerian bank sync", kuvra: "Mono / Okra integration", competitor: "US/Canada/UK only", winner: "kuvra" },
      { feature: "WhatsApp invoice send", kuvra: "One tap", competitor: "Email only", winner: "kuvra" },
      { feature: "Flutterwave payments", kuvra: "Native + split accounts", competitor: "Stripe/Square only", winner: "kuvra" },
      { feature: "Free trial", kuvra: "14 days · no card", competitor: "30 days · card required", winner: "tie" },
      { feature: "Mature US tax features (e.g. 1099)", kuvra: "Not applicable", competitor: "Comprehensive", winner: "competitor" },
      { feature: "Third-party app ecosystem", kuvra: "Growing", competitor: "Large marketplace", winner: "competitor" },
    ],
  },
  {
    slug: "bamboohr",
    suiteId: "team",
    competitor: "BambooHR",
    competitorBlurb:
      "US-focused HR platform — strong polish, but priced and localized for North American markets.",
    competitorPriceNote: "Per-employee USD pricing",
    rows: [
      { feature: "PAYE auto-calculation by Nigerian state", kuvra: "Built-in", competitor: "Not supported", winner: "kuvra" },
      { feature: "Pension & NHF deductions", kuvra: "Built-in", competitor: "Not applicable", winner: "kuvra" },
      { feature: "Bulk salary disbursement (NGN)", kuvra: "One click", competitor: "US payroll partners", winner: "kuvra" },
      { feature: "Payslips on WhatsApp", kuvra: "Built-in", competitor: "Email only", winner: "kuvra" },
      { feature: "Global employee directory maturity", kuvra: "Growing", competitor: "Comprehensive", winner: "competitor" },
    ],
  },
  {
    // Ticket C: /solutions/team linked here (404 on the live site).
    // Building the page is better than deleting the product's link.
    slug: "payspace",
    suiteId: "team",
    competitor: "PaySpace",
    competitorBlurb:
      "Established payroll/HR vendor with strong multi-country coverage and a heavier implementation footprint.",
    competitorPriceNote: "Module-based, quote-led pricing",
    rows: [
      { feature: "PAYE under Nigeria Tax Act 2025", kuvra: "Built-in, updated centrally", competitor: "Built-in", winner: "tie" },
      { feature: "Self-serve setup for small teams", kuvra: "Minutes, no implementation project", competitor: "Implementation-led", winner: "kuvra" },
      { feature: "Finance + HR in one login", kuvra: "Same records, one bill", competitor: "Separate finance tooling", winner: "kuvra" },
      { feature: "Multi-country statutory depth", kuvra: "Nigeria-first", competitor: "Broad", winner: "competitor" },
    ],
  },
];

export function getComparison(slug: string): Comparison | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}

export function tallyRows(rows: CompareRow[]) {
  return {
    kuvraWins: rows.filter((r) => r.winner === "kuvra").length,
    competitorWins: rows.filter((r) => r.winner === "competitor").length,
    ties: rows.filter((r) => r.winner === "tie").length,
  };
}
