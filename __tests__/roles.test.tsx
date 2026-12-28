import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import CareersBoard from "@/components/CareersBoard";
import ApplyModal from "@/components/ApplyModal";
import { ROLES, getRoleTitle } from "@/lib/roles";

afterEach(cleanup);

/**
 * Ticket A regression: on the live site the Frontend Engineer Apply
 * button opened nothing while Backend/Sales/General worked.
 * Every role card must open a dialog titled for that role.
 */
describe("careers Apply buttons (Ticket A)", () => {
  it("every role id resolves to a title — no silent mismatches", () => {
    for (const role of ROLES) {
      expect(getRoleTitle(role.id)).toBe(role.title);
    }
    expect(getRoleTitle("general")).toBe("General application");
    expect(() => getRoleTitle("frontend")).toThrow(/Unknown role id/);
  });

  it.each(ROLES.map((r) => [r.title, r] as const))(
    "Apply for %s opens its dialog",
    (_title, role) => {
      render(<CareersBoard />);
      const applyButtons = screen.getAllByRole("button", { name: "Apply" });
      const index = ROLES.findIndex((r) => r.id === role.id);
      fireEvent.click(applyButtons[index]);
      const dialog = screen.getByRole("dialog");
      expect(within(dialog).getByText(role.title)).toBeTruthy();
    },
  );

  it("Get in touch opens the General application dialog", () => {
    render(<CareersBoard />);
    fireEvent.click(screen.getByRole("button", { name: "Get in touch" }));
    expect(screen.getByText("General application")).toBeTruthy();
  });
});

describe("ApplyModal validation (audit §3.8)", () => {
  it("rejects empty fields with field-specific errors wired to inputs", () => {
    render(<ApplyModal roleTitle="Frontend Engineer" open onClose={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Submit application" }));
    expect(screen.getByText("Tell us your name.")).toBeTruthy();
    expect(screen.getByText("We need an email to reply to.")).toBeTruthy();
    const email = screen.getByLabelText(/Email/) as HTMLInputElement;
    expect(email.getAttribute("aria-invalid")).toBe("true");
    expect(email.getAttribute("aria-describedby")).toBe("email-error");
  });

  it("rejects a malformed email client-side instead of submitting it", () => {
    render(<ApplyModal roleTitle="Frontend Engineer" open onClose={() => {}} />);
    fireEvent.change(screen.getByLabelText(/Full name/), {
      target: { value: "Test Person" },
    });
    fireEvent.change(screen.getByLabelText(/Email/), {
      target: { value: "not-an-email" },
    });
    fireEvent.change(screen.getByLabelText(/Why this role/), {
      target: { value: "I build Next.js apps for African SMBs and care about CWV." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Submit application" }));
    expect(screen.getByText(/doesn't look complete/)).toBeTruthy();
    // No success state: nothing was (pretend-)submitted.
    expect(screen.queryByText(/nothing was sent/)).toBeNull();
  });
});
