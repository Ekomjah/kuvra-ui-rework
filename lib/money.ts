/**
 * Ticket D — shared money/rate input parser for the calculators.
 *
 * Audit finding (§3.14): the live VAT and PAYE calculators silently
 * corrupted input — `-500` was treated as +500, a `-10`% rate became
 * 10%, `abc` became ₦0.00, and a 150% VAT rate was accepted, all with
 * no error shown. Root cause class: `Math.abs(parseFloat(x) || 0)`.
 *
 * Fix pattern: parsing returns a discriminated result; the UI shows
 * the error inline (aria-describedby) and never computes with bad
 * input. Covered by __tests__/money.test.ts with the exact live cases.
 */

export type ParseResult =
  | { ok: true; value: number }
  | { ok: false; error: string };

const MAX_AMOUNT = 1_000_000_000_000; // ₦1 trillion sanity cap

function clean(raw: string): string {
  return raw.trim().replace(/[₦\s,]/g, "");
}

export function parseAmountInput(raw: string, fieldLabel = "Amount"): ParseResult {
  const value = clean(raw);
  if (value === "") return { ok: false, error: `${fieldLabel} is required.` };
  if (value.startsWith("-"))
    return { ok: false, error: `${fieldLabel} can't be negative.` };
  if (/[^0-9.]/.test(value) || (value.match(/\./g) ?? []).length > 1)
    return {
      ok: false,
      error: `${fieldLabel} must be a number (digits and an optional decimal point).`,
    };
  const num = Number(value);
  if (!Number.isFinite(num))
    return { ok: false, error: `${fieldLabel} must be a number.` };
  if (num > MAX_AMOUNT)
    return { ok: false, error: `${fieldLabel} is too large.` };
  return { ok: true, value: num };
}

export function parseRateInput(raw: string): ParseResult {
  const value = clean(raw).replace(/%$/, "");
  if (value === "") return { ok: false, error: "Rate is required." };
  if (value.startsWith("-"))
    return { ok: false, error: "Rate can't be negative." };
  if (/[^0-9.]/.test(value) || (value.match(/\./g) ?? []).length > 1)
    return { ok: false, error: "Rate must be a number." };
  const num = Number(value);
  if (!Number.isFinite(num))
    return { ok: false, error: "Rate must be a number." };
  if (num > 100)
    return { ok: false, error: "Rate can't be more than 100%." };
  return { ok: true, value: num };
}

export function formatAmount(value: number): string {
  return value.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatNairaAmount(value: number): string {
  return `₦${Math.round(value).toLocaleString("en-NG")}`;
}
