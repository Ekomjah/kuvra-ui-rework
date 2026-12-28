import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import HomePage from "@/app/page";

afterEach(cleanup);

/** Audit §3.2: hero "Watch demo" was a dead button on the live site. */
describe("hero Watch demo (Ticket: dead CTA)", () => {
  it("opens an accessible dialog instead of doing nothing", () => {
    render(<HomePage />);
    fireEvent.click(screen.getByRole("button", { name: /Watch demo/ }));
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByText(/90-second tour/)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Close demo" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
