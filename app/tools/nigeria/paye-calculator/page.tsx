"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PAYE_BANDS, calculatePaye } from "@/lib/calculators";
import { formatNairaAmount, parseAmountInput, type ParseResult } from "@/lib/money";

/** Empty salary fields count as 0; anything else must parse cleanly (Ticket D). */
function parseOptional(raw: string, label: string): ParseResult {
  if (raw.trim() === "") return { ok: true, value: 0 };
  return parseAmountInput(raw, label);
}

interface FieldDef {
  key: string;
  label: string;
  hint?: string;
}

const PAY_FIELDS: FieldDef[] = [
  { key: "basic", label: "Basic salary ₦" },
  { key: "housing", label: "Housing allowance ₦" },
  { key: "transport", label: "Transport allowance ₦" },
  { key: "other", label: "Other allowances ₦" },
];

export default function PayeCalculatorPage() {
  const [values, setValues] = useState<Record<string, string>>({
    basic: "300000",
    housing: "150000",
    transport: "50000",
    other: "",
    rent: "1200000",
  });
  const [pension, setPension] = useState(true);
  const [nhf, setNhf] = useState(true);

  const parsed = useMemo(() => {
    const fields: Record<string, ParseResult> = {
      basic: parseOptional(values.basic, "Basic salary"),
      housing: parseOptional(values.housing, "Housing allowance"),
      transport: parseOptional(values.transport, "Transport allowance"),
      other: parseOptional(values.other, "Other allowances"),
      rent: parseOptional(values.rent, "Annual rent"),
    };
    const allOk = Object.values(fields).every((f) => f.ok);
    const num = (key: string) => (fields[key].ok ? fields[key].value : 0);
    const result = allOk
      ? calculatePaye({
          basic: num("basic"),
          housing: num("housing"),
          transport: num("transport"),
          other: num("other"),
          annualRent: num("rent"),
          contributesPension: pension,
          contributesNhf: nhf,
        })
      : null;
    return { fields, result };
  }, [values, pension, nhf]);

  const moneyInput = (key: string, label: string, hint?: string) => {
    const field = parsed.fields[key];
    const errorId = `${key}-error`;
    return (
      <div key={key}>
        <label htmlFor={key} className="text-sm font-medium text-gray-800">
          {label}
        </label>
        {hint && <p className="text-xs text-gray-500">{hint}</p>}
        <input
          id={key}
          type="text"
          inputMode="decimal"
          value={values[key]}
          placeholder="0"
          onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
          aria-invalid={!field.ok}
          aria-describedby={field.ok ? undefined : errorId}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
        />
        {!field.ok && (
          <p id={errorId} role="alert" className="mt-1 text-sm text-red-600">
            {field.error}
          </p>
        )}
      </div>
    );
  };

  const { result } = parsed;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-sm text-gray-500">
        <Link href="/tools" className="hover:underline">Free tools</Link> / Nigeria PAYE calculator
      </p>
      <h1 className="mt-2 text-4xl font-bold text-gray-900">Nigeria PAYE calculator 2026</h1>
      <p className="mt-3 max-w-2xl text-gray-600">
        Work out monthly PAYE and take-home pay under the Nigeria Tax Act 2025, which
        took effect on 1 January 2026. Enter monthly pay; the calculation runs on
        annual figures, as the law does.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-5">
        <div className="rounded-2xl border border-gray-200 p-6 md:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Monthly pay
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {PAY_FIELDS.map((f) => moneyInput(f.key, f.label))}
          </div>

          <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-gray-500">
            Reliefs
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {moneyInput(
              "rent",
              "Annual rent you pay ₦",
              "20% of rent is deductible, up to ₦500,000 a year",
            )}
          </div>
          <div className="mt-4 space-y-2">
            <label className="flex items-center gap-2 text-sm text-gray-800">
              <input
                type="checkbox"
                checked={pension}
                onChange={(e) => setPension(e.target.checked)}
                className="h-4 w-4"
              />
              Contributes to pension
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-800">
              <input
                type="checkbox"
                checked={nhf}
                onChange={(e) => setNhf(e.target.checked)}
                className="h-4 w-4"
              />
              Contributes to NHF
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6 md:col-span-2">
          {result ? (
            <>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Monthly take-home
              </p>
              <p className="mt-1 text-3xl font-bold text-gray-900">
                {formatNairaAmount(result.takeHome)}
              </p>
              <p className="mt-1 text-sm text-gray-600">
                PAYE {formatNairaAmount(result.payeMonthly)}/month ·{" "}
                {result.effectiveRate.toFixed(1)}% effective rate
              </p>
              <dl className="mt-4 space-y-1 text-sm text-gray-700">
                <div className="flex justify-between">
                  <dt>Gross pay</dt>
                  <dd>{formatNairaAmount(result.monthlyGross)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>PAYE tax</dt>
                  <dd>−{formatNairaAmount(result.payeMonthly)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Pension (8%)</dt>
                  <dd>−{formatNairaAmount(result.pensionMonthly)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>NHF (2.5% of basic)</dt>
                  <dd>−{formatNairaAmount(result.nhfMonthly)}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p role="alert" className="text-sm text-red-700">
              Fix the highlighted fields to see take-home pay — negatives and letters
              won&rsquo;t be quietly turned into positive numbers.
            </p>
          )}
          <Link
            href="/signup?suite=team"
            className="mt-5 block rounded-full bg-teal-700 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-teal-800"
          >
            Run payroll with PAYE built in →
          </Link>
        </div>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-gray-900">2026 PAYE tax bands</h2>
      <div className="mt-3 max-w-2xl overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="py-2 pr-4 font-semibold">Annual taxable income</th>
              <th className="py-2 font-semibold">Rate</th>
            </tr>
          </thead>
          <tbody>
            {PAYE_BANDS.map((band) => (
              <tr key={band.label} className="border-b border-gray-100">
                <td className="py-2 pr-4 text-gray-700">{band.label}</td>
                <td className="py-2 text-gray-700">{Math.round(band.rate * 100)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8 max-w-2xl text-sm text-gray-500">
        This calculator gives an estimate for planning. It is not tax advice.
      </p>
    </div>
  );
}
