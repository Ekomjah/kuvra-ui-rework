import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { COMPARISONS } from "@/lib/compare";
import { REDIRECTS, ROUTES } from "@/lib/routes";

const APP_DIR = path.join(__dirname, "..", "app");

function pageExists(routePath: string): boolean {
  // Dynamic segments: /solutions/finance served by app/solutions/[id]/page.tsx
  if (routePath.startsWith("/solutions/")) {
    return existsSync(path.join(APP_DIR, "solutions/[id]/page.tsx"));
  }
  return existsSync(path.join(APP_DIR, routePath, "page.tsx"));
}

/**
 * Ticket C (audit §3.3/§3.6/§3.7): every footer/nav registry entry must
 * resolve to a real page — the live /security footer link 404'd on
 * every page, and the HR page linked to two dead compare slugs.
 */
describe("route registry (Ticket C)", () => {
  it("every registered internal route has a page", () => {
    const missing = ROUTES.filter((r) => !pageExists(r.path)).map((r) => r.path);
    expect(missing).toEqual([]);
  });

  it("the stale /compare/bamboohr-lite link redirects to the canonical slug", () => {
    expect(REDIRECTS).toContainEqual({
      source: "/compare/bamboohr-lite",
      destination: "/compare/bamboohr",
    });
  });

  it("compare slugs advertised on the HR page all exist as data", () => {
    const slugs = COMPARISONS.map((c) => c.slug);
    // Live: bamboohr-lite 404'd, payspace didn't exist at all.
    expect(slugs).toContain("bamboohr");
    expect(slugs).toContain("payspace");
    expect(slugs).toContain("quickbooks");
    expect(existsSync(path.join(APP_DIR, "compare/[slug]/page.tsx"))).toBe(true);
  });

  it("security page exists (was 404 everywhere on live)", () => {
    expect(pageExists("/security")).toBe(true);
  });
});
