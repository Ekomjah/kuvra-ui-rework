/**
 * Ticket B — single source of truth for suites & pricing.
 *
 * Audit finding (§3.4): the live site hard-codes suite names, module
 * counts and prices in at least five places (pricing page, nav dropdown,
 * /features, home teasers, compare pages), and they disagree:
 *   - Finance: ₦4,000/8 modules on /pricing vs ₦5,000/12 modules on
 *     /compare/quickbooks
 *   - Purchasing: ₦5,000 on /pricing vs "CUSTOM" on /solutions/enterprise
 *   - Bundle ₦25,000/mo labelled "Best value" while the four suites
 *     summed to ₦19,000/mo on the same page
 *   - "6 solutions" (nav) vs "4 solutions" (everywhere else)
 *
 * This module is the ONLY place those facts live. Every page imports
 * from here. Canonical prices below are taken from the live /pricing
 * page (2026-12-27). The bundle price is repriced in this prototype to
 * sit below the sum of its parts (marked TODO(product)); the invariant
 * is enforced by __tests__/suites.test.ts so the numbers can never
 * silently drift apart again. Savings copy is always *computed* from
 * these numbers — never hand-written ("Save up to 17%").
 */

export type BillingPeriod = "monthly" | "yearly";

export interface Suite {
  id: string;
  name: string;
  tagline: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  modules: string[];
  includesLabel: string;
}

export const SUITES: Suite[] = [
  {
    id: "finance",
    name: "Finance Suite",
    tagline: "Run your books in 10 minutes a day",
    description:
      "Invoicing, expense tracking, reports, and tax compliance — built for how African SMBs actually work.",
    monthlyPrice: 4000,
    yearlyPrice: 42000,
    modules: [
      "Invoicing",
      "Expenses",
      "Reports",
      "Tax & VAT",
      "Banking",
      "Reconciliation",
      "Cash Flow Forecast",
      "Fund Management",
    ],
    includesLabel: "Invoicing, Expenses, Reports, Tax & VAT and 4 more",
  },
  {
    id: "inventory",
    name: "Retail & Inventory Suite",
    tagline: "Stock, storefront, and supply chain",
    description:
      "Inventory tracking, point-of-sale, purchase orders, and supplier management for stuff-based businesses.",
    monthlyPrice: 5000,
    yearlyPrice: 50000,
    modules: ["Inventory", "Point of Sale", "Suppliers", "Purchase Orders"],
    includesLabel: "Inventory, Point of Sale, Suppliers, Purchase Orders",
  },
  {
    id: "team",
    name: "Kuvra HR",
    tagline: "Manage your people, pay them right",
    description:
      "Payroll, time tracking, leave, and team permissions for organizations with employees.",
    monthlyPrice: 5000,
    yearlyPrice: 50000,
    modules: [
      "Team & Permissions",
      "Payroll",
      "Time Tracking",
      "Recruiting",
      "Offboarding",
      "Benefits",
      "Learning",
      "Engagement",
      "Disciplinary",
      "Assets",
      "HR Helpdesk",
      "Scheduling",
      "Activity Logs",
      "Approval Workflows",
    ],
    includesLabel: "Team & Permissions, Payroll, Time Tracking, Recruiting and 10 more",
  },
  {
    id: "enterprise",
    name: "Purchasing",
    tagline: "Source, approve and pay for everything you buy",
    description:
      "Requisition to purchase order to three-way match, with budget envelopes, approval policies and a vendor portal.",
    monthlyPrice: 5000,
    yearlyPrice: 50000,
    modules: ["Fund Management", "Procurement", "Compliance"],
    includesLabel: "Fund Management, Procurement, Compliance",
  },
];

/**
 * TODO(product): confirm bundle pricing. Prototype value is set below
 * the sum of the parts so the "bundle saves money" claim is true;
 * the live site's ₦25,000/mo was *above* the ₦19,000 sum.
 */
export const BUNDLE = {
  id: "all-access",
  name: "All-Access Bundle",
  tagline: "Every core suite in one subscription, on a single bill.",
  monthlyPrice: 17000,
  yearlyPrice: 170000,
  suiteIds: SUITES.map((s) => s.id),
};

export function getSuite(id: string): Suite {
  const suite = SUITES.find((s) => s.id === id);
  if (!suite) throw new Error(`Unknown suite id: ${id}`);
  return suite;
}

export function priceFor(
  item: { monthlyPrice: number; yearlyPrice: number },
  period: BillingPeriod,
): number {
  return period === "monthly" ? item.monthlyPrice : item.yearlyPrice;
}

/** Yearly saving vs paying monthly for 12 months, in naira and %. */
export function yearlySaving(item: {
  monthlyPrice: number;
  yearlyPrice: number;
}): { amount: number; percent: number } {
  const amount = item.monthlyPrice * 12 - item.yearlyPrice;
  const percent = Math.round((amount / (item.monthlyPrice * 12)) * 1000) / 10;
  return { amount, percent };
}

/** Bundle saving vs buying each suite separately for the same period. */
export function bundleSaving(period: BillingPeriod): {
  amount: number;
  percent: number;
} {
  const separate = SUITES.reduce((sum, s) => sum + priceFor(s, period), 0);
  const bundle = priceFor(BUNDLE, period);
  const amount = separate - bundle;
  const percent = Math.round((amount / separate) * 1000) / 10;
  return { amount, percent };
}

/** Headline copy is computed, never hand-written (audit §3.4). */
export function maxYearlySavingPercent(): number {
  return Math.max(
    ...SUITES.map((s) => yearlySaving(s).percent),
    bundleSaving("yearly").percent,
  );
}

export function formatNaira(value: number): string {
  return `₦${value.toLocaleString("en-NG")}`;
}
