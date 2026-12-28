import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import PricingPage from "@/app/pricing/page";

afterEach(cleanup);

/**
 * Ticket B: toggle semantics + contrast.
 * Live bug (§3.4): after clicking Yearly the active pill still read
 * "Monthly" and the Yearly label was dark-on-dark. Here aria-checked
 * is the source of truth and the active option is the teal one.
 */
describe("pricing toggle", () => {
  it("switches prices, savings copy and aria-checked together", () => {
    render(<PricingPage />);

    const monthly = screen.getByRole("radio", { name: "Monthly" });
    const yearly = screen.getByRole("radio", { name: /Yearly/ });
    expect(monthly.getAttribute("aria-checked")).toBe("true");
    expect(yearly.getAttribute("aria-checked")).toBe("false");
    expect(screen.getAllByText("₦4,000").length).toBeGreaterThan(0);
    expect(screen.queryByText("₦42,000")).toBeNull();

    fireEvent.click(yearly);

    expect(yearly.getAttribute("aria-checked")).toBe("true");
    expect(monthly.getAttribute("aria-checked")).toBe("false");
    // Yearly prices from lib/suites.ts (Finance ₦42,000/yr etc.)
    expect(screen.getAllByText("₦42,000").length).toBeGreaterThan(0);
    expect(screen.getAllByText("/year").length).toBeGreaterThan(0);
    // Per-suite saving is computed, not hand-written.
    expect(screen.getByText(/Save ₦6,000\/year \(12\.5%\)/)).toBeTruthy();
    expect(screen.getAllByText(/Save up to 17%/).length).toBeGreaterThan(0);
  });
});
