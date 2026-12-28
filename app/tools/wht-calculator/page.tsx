"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { WHT_CATEGORIES, calculateWht } from "@/lib/calculators";
import { formatAmount, parseAmountInput, parseRateInput } from "@/lib/money";

/**
 * WHT calculator — reuses the Ticket D parser and VAT/PAYE page
 * pattern. Default example mirrors Kuvra's guide: service fee
 * ₦100,000, WHT (10%) ₦10,000, payable ₦90,000.
 */
export default function WhtCalculatorPage() {
  const [category, setCategory] = useState("professional");
  const [rateRaw, setRateRaw] = useState("10");
  const [amountRaw, setAmountRaw] = useState("100000");

  const rate = useMemo(() => parseRateInput(rateRaw), [rateRaw]);
  const amount = useMemo(
    () => parseAmountInput(amountRaw, "Gross amount"),
    [amountRaw],
  );
  const result =
    rate.ok && amount.ok ? calculateWht(amount.value, rate.value) : null;

  const onCategory = (id: string) => {
    const found = WHT_CATEGORIES.find((c) => c.id === id);
    setCategory(id);
    if (found && found.rate !== null) setRateRaw(String(found.rate));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-sm text-gray-500">
        <Link href="/tools" className="hover:underline">Free tools</Link> / WHT calculator
      </p>
      <h1 className="mt-2 text-4xl font-bold text-gray-900">Withholding tax (WHT) calculator</h1>
      <p className="mt-3 max-w-2xl text-gray-600">
        Work out how much to deduct at source, and the net amount payable to the
        recipient. The payer deducts WHT, remits it by the 21st of the following
        month, and issues a WHT credit note.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-5">
        <div className="rounded-2xl border border-gray-200 p-6 md:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="wht-category" className="text-sm font-medium text-gray-800">
                Type of payment
              </label>
              <select
                id="wht-category"
                value={category}
                onChange={(e) => onCategory(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
              >
                {WHT_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-gray-500">
                Construction and supply of goods often attract lower rates under the
                revised schedule — pick Custom and enter the current rate.
              </p>
            </div>
            <div>
              <label htmlFor="wht-rate" className="text-sm font-medium text-gray-800">
                Rate %
              </label>
              <input
                id="wht-rate"
                type="text"
                inputMode="decimal"
                value={rateRaw}
                onChange={(e) => setRateRaw(e.target.value)}
                aria-invalid={!rate.ok}
                aria-describedby={rate.ok ? undefined : "wht-rate-error"}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
              />
              {!rate.ok && (
                <p id="wht-rate-error" role="alert" className="mt-1 text-sm text-red-600">
                  {rate.error}
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="wht-amount" className="text-sm font-medium text-gray-800">
                Gross amount (₦, before WHT)
              </label>
              <input
                id="wht-amount"
                type="text"
                inputMode="decimal"
                value={amountRaw}
                onChange={(e) => setAmountRaw(e.target.value)}
                aria-invalid={!amount.ok}
                aria-describedby={amount.ok ? undefined : "wht-amount-error"}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
              />
              {!amount.ok && (
                <p id="wht-amount-error" role="alert" className="mt-1 text-sm text-red-600">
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
                <span>Gross amount</span>
                <span>{formatAmount(result.gross)}</span>
              </p>
              <p className="mt-2 flex justify-between text-sm text-gray-700">
                <span>WHT at {rate.ok ? rate.value : 0}% (remit to NRS/SIRS)</span>
                <span>−{formatAmount(result.tax)}</span>
              </p>
              <p className="mt-3 flex justify-between border-t border-teal-200 pt-3 text-lg font-bold text-gray-900">
                <span>Net payable</span>
                <span>{formatAmount(result.net)}</span>
              </p>
              <p className="mt-3 text-xs text-gray-500">
                Issue the recipient a WHT credit note for the tax deducted — they
                claim it as a credit against their own income tax.
              </p>
            </>
          ) : (
            <p role="alert" className="text-sm text-red-700">
              Fix the highlighted fields to see the deduction — we won&rsquo;t guess at
              numbers you didn&rsquo;t enter.
            </p>
          )}
          <Link
            href="/signup?suite=finance"
            className="mt-5 block rounded-full bg-teal-700 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-teal-800"
          >
            Invoices with WHT worked out →
          </Link>
        </div>
      </div>

      <p className="mt-8 max-w-2xl text-sm text-gray-500">
        Rates were revised by the 2024 withholding tax regulations, and small
        businesses with a valid Tax ID may be exempt on smaller transactions. This
        calculator gives an estimate for planning — it is not tax advice. Confirm
        the current schedule with the NRS or a tax professional before applying a
        rate.
      </p>
    </div>
  );
}
