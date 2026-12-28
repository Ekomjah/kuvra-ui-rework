/**
 * Ticket C — route registry.
 *
 * Audit finding (§3.3, §3.6, §3.7): footer/nav links drifted from real
 * routes — /security linked everywhere but 404'd, the HR page linked
 * to /compare/bamboohr-lite and /compare/payspace (both 404), and the
 * Help page linked to status.kuvra.ng / kb.kuvra.ng, which don't
 * resolve in DNS.
 *
 * Fix pattern: navigation/footer/compare links are generated from this
 * registry, and __tests__/routes.test.ts asserts every registered
 * internal path maps to a real page (or a redirect in next.config.js).
 * External status/KB links are removed until those subdomains exist —
 * a missing link beats a dead one.
 */

export interface RouteEntry {
  path: string;
  label: string;
  group: "Solutions" | "Product" | "Company" | "Support" | "Legal";
}

export const ROUTES: RouteEntry[] = [
  { path: "/solutions/finance", label: "Finance Suite", group: "Solutions" },
  { path: "/solutions/inventory", label: "Retail & Inventory", group: "Solutions" },
  { path: "/solutions/team", label: "Kuvra HR", group: "Solutions" },
  { path: "/solutions/enterprise", label: "Purchasing", group: "Solutions" },
  { path: "/pricing", label: "Pricing", group: "Product" },
  { path: "/features", label: "All Features", group: "Product" },
  { path: "/mobile-app", label: "Mobile App", group: "Product" },
  { path: "/about", label: "About Us", group: "Company" },
  { path: "/careers", label: "Careers", group: "Company" },
  { path: "/partners", label: "Partner with us", group: "Company" },
  { path: "/contact", label: "Contact Sales", group: "Company" },
  { path: "/help", label: "Help Center", group: "Support" },
  { path: "/guides", label: "Business Guides", group: "Support" },
  { path: "/tools", label: "Free Tax Calculators", group: "Support" },
  { path: "/developers", label: "API & integrations", group: "Support" },
  { path: "/privacy", label: "Privacy Policy", group: "Legal" },
  { path: "/terms", label: "Terms of Service", group: "Legal" },
  { path: "/security", label: "Security", group: "Legal" },
];

export function routesByGroup(group: RouteEntry["group"]): RouteEntry[] {
  return ROUTES.filter((r) => r.group === group);
}

/** Redirects registered in next.config.js for stale external links. */
export const REDIRECTS: { source: string; destination: string }[] = [
  { source: "/compare/bamboohr-lite", destination: "/compare/bamboohr" },
];
