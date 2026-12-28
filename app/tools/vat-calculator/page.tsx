"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { calculateVat, type VatMode } from "@/lib/calculators";
import { formatAmount, parseAmountInput, parseRateInput } from "@/lib/money";

const COUNTRIES: { code: string; label: string; rate: number }[] = [
  { code: "NG", label: "Nigeria (VAT 7.5%)", rate: 7.5 },
  { code: "KE", label: "Kenya (VAT 16%)", rate: 16 },
  { code: "ZA", label: "South Africa (VAT 15%)", rate: 15 },
  { code: "EG", label: "Egypt (VAT 14%)", rate: 14 },
  { code: "UG", label: "Uganda (VAT 18%)", rate: 18 },
  { code: "TZ", label: "Tanzania (VAT 18%)", rate: 18 },
  { code: "RW", label: "Rwanda (VAT 18%)", rate: 18 },
  { code: "GB", label: "United Kingdom (VAT 20%)", rate: 20 },
  { code: "DE", label: "Germany (VAT 19%)", rate: 19 },
  { code: "FR", label: "France (VAT 20%)", rate: 20 },
  { code: "AE", label: "United Arab Emirates (VAT 5%)", rate: 5 },
  { code: "SA", label: "Saudi Arabia (VAT 15%)", rate: 15 },
  { code: "AU", label: "Australia (GST 10%)", rate: 10 },
  { code: "NZ", label: "New Zealand (GST 15%)", rate: 15 },
  { code: "SG", label: "Singapore (GST 9%)", rate: 9 },
];

/**
 * Ticket D: inputs go through lib/money parsers. Negative/text/>100%
 * inputs show inline errors and never compute (live site silently
 * abs()'d them, audit §3.14). Default country is Nigeria — the live
 * tool defaulted to the UK at 20% (§3.15).
 */
export default function VatCalculatorPage() {
  const [mode, setMode] = useState<VatMode>("add");
  const [country, setCountry] = useState("NG");
  const [rateRaw, setRateRaw] = useState("7.5");
  const [amountRaw, setAmountRaw] = useState("1000");

  const rate = useMemo(() => parseRateInput(rateRaw), [rateRaw]);
  const amount = useMemo(
    () => parseAmountInput(amountRaw, "Amount"),
    [amountRaw],
  );
  const result =
    rate.ok && amount.ok ? calculateVat(mode, amount.value, rate.value) : null;

  const onCountry = (code: string) => {
    const found = COUNTRIES.find((c) => c.code === code);
    setCountry(code);
    if (found) setRateRaw(String(found.rate));
  };

  const tabClass = (active: boolean) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium ${
      active ? "bg-teal-700 text-white" : "text-gray-600 hover:text-gray-900"
    }`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-sm text-gray-500">
        <Link href="/tools" className="hover:underline">Free tools</Link> / VAT calculator
      </p>
      <h1 className="mt-2 text-4xl font-bold text-gray-900">VAT calculator for any country</h1>
      <p className="mt-3 max-w-2xl text-gray-600">
        Add VAT to a price, or find the VAT inside a total. Pick a country for its
        standard rate, or type any rate.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-5">
        <div className="rounded-2xl border border-gray-200 p-6 md:col-span-3">
          <div role="tablist" aria-label="VAT mode" className="inline-flex rounded-lg bg-gray-100 p-1">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "add"}
              onClick={() => setMode("add")}
              className={tabClass(mode === "add")}
            >
              Add VAT
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "remove"}
              onClick={() => setMode("remove")}
              className={tabClass(mode === "remove")}
            >
              Remove VAT
            </button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="country" className="text-sm font-medium text-gray-800">
                Country
              </label>
              <select
                id="country"
                value={country}
                onChange={(e) => onCountry(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
                <option value="custom">Other / custom rate</option>
              </select>
            </div>
            <div>
              <label htmlFor="rate" className="text-sm font-medium text-gray-800">
                Rate %
              </label>
              <input
                id="rate"
                type="text"
                inputMode="decimal"
                value={rateRaw}
                onChange={(e) => setRateRaw(e.target.value)}
                aria-invalid={!rate.ok}
                aria-describedby={rate.ok ? undefined : "rate-error"}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
              />
              {!rate.ok && (
                <p id="rate-error" role="alert" className="mt-1 text-sm text-red-600">
                  {rate.error}
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="amount" className="text-sm font-medium text-gray-800">
                {mode === "add" ? "Price before VAT" : "Total including VAT"}
              </label>
              <input
                id="amount"
                type="text"
                inputMode="decimal"
                value={amountRaw}
                onChange={(e) => setAmountRaw(e.target.value)}
                aria-invalid={!amount.ok}
                aria-describedby={amount.ok ? undefined : "amount-error"}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
              />
              {!amount.ok && (
                <p id="amount-error" role="alert" className="mt-1 text-sm text-red-600">
                  {amount.error}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6 md:col-span-2">
          {result ? (
            <>
              <p className="flex justify-between text-sm text-gray-700">
                <span>Amount before VAT</span>
                <span>{formatAmount(result.before)}</span>
              </p>
              <p className="mt-2 flex justify-between text-sm text-gray-700">
                <span>VAT at {rate.ok ? rate.value : 0}%</span>
                <span>{formatAmount(result.vat)}</span>
              </p>
              <p className="mt-3 flex justify-between border-t border-teal-200 pt-3 text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>{formatAmount(result.total)}</span>
              </p>
            </>
          ) : (
            <p role="alert" className="text-sm text-red-700">
              Fix the highlighted fields to see the result — we won&rsquo;t guess at
              numbers you didn&rsquo;t enter.
            </p>
          )}
          <Link
            href="/signup?suite=finance"
            className="mt-5 block rounded-full bg-teal-700 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-teal-800"
          >
            Send invoices with tax worked out →
          </Link>
        </div>
      </div>

      <p className="mt-8 max-w-2xl text-sm text-gray-500">
        This calculator gives an estimate for planning. It is not tax advice. Confirm
        with your tax authority or a tax adviser before filing.
      </p>
    </div>
  );
}
