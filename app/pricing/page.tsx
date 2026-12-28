"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BUNDLE,
  SUITES,
  bundleSaving,
  formatNaira,
  maxYearlySavingPercent,
  priceFor,
  yearlySaving,
  type BillingPeriod,
} from "@/lib/suites";

/**
 * Ticket B: prices/modules import from lib/suites.ts only; the savings
 * headline is computed (maxYearlySavingPercent), never hand-written;
 * the toggle exposes aria-checked with a high-contrast active state
 * (the live toggle left "Yearly" dark-on-dark after switching).
 */
export default function PricingPage() {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const headline = Math.round(maxYearlySavingPercent());

  const optionClass = (active: boolean) =>
    `rounded-full px-5 py-2 text-sm font-semibold ${
      active ? "bg-teal-700 text-white" : "bg-white text-gray-700 hover:text-teal-700"
    }`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-center text-4xl font-bold text-gray-900">
        Pricing built around how you work
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-gray-600">
        Four focused solutions. Pick what you need today, add more as you grow. Free
        14-day trial on every suite.
      </p>

      <div className="mt-8 flex justify-center">
        <div
          role="radiogroup"
          aria-label="Billing period"
          className="inline-flex rounded-full border border-gray-300 bg-white p-1"
        >
          <button
            type="button"
            role="radio"
            aria-checked={period === "monthly"}
            onClick={() => setPeriod("monthly")}
            className={optionClass(period === "monthly")}
          >
            Monthly
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={period === "yearly"}
            onClick={() => setPeriod("yearly")}
            className={optionClass(period === "yearly")}
          >
            Yearly <span className="font-normal">Save up to {headline}%</span>
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {SUITES.map((suite) => {
          const saving = yearlySaving(suite);
          return (
            <article key={suite.id} className="flex flex-col rounded-2xl border border-gray-200 p-6">
              <h2 className="font-bold text-gray-900">{suite.name}</h2>
              <p className="mt-1 text-sm text-gray-500">{suite.tagline}</p>
              <p className="mt-4">
                <span className="text-3xl font-bold text-gray-900">
                  {formatNaira(priceFor(suite, period))}
                </span>
                <span className="text-sm text-gray-500">
                  {period === "monthly" ? "/month" : "/year"}
                </span>
              </p>
              {period === "yearly" && (
                <p className="mt-1 text-sm font-medium text-teal-700">
                  Save {formatNaira(saving.amount)}/year ({saving.percent}%)
                </p>
              )}
              <h3 className="mt-5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                Modules included
              </h3>
              <ul className="mt-2 flex-1 list-disc space-y-1 pl-5 text-sm text-gray-700">
                {suite.modules.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <Link
                href={`/signup?suite=${suite.id}&billing=${period}`}
                className="mt-6 rounded-full bg-teal-700 px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-teal-800"
              >
                Start free trial
              </Link>
              <Link
                href={`/solutions/${suite.id}`}
                className="mt-3 text-center text-sm font-semibold text-teal-700 hover:underline"
              >
                Learn more →
              </Link>
            </article>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl bg-gray-950 p-6 text-white sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-300">
            All-Access Bundle
          </p>
          <h2 className="mt-1 text-xl font-bold">{BUNDLE.tagline}</h2>
          <p className="mt-1 text-sm text-gray-300">
            {SUITES.map((s) => s.name).join(" · ")}
          </p>
          <p className="mt-2 text-sm text-teal-300">
            Save {formatNaira(bundleSaving(period).amount)}
            {period === "monthly" ? "/month" : "/year"} (
            {bundleSaving(period).percent}%) vs buying suites separately.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:text-right">
          <p className="text-3xl font-bold">
            {formatNaira(priceFor(BUNDLE, period))}
            <span className="text-sm font-normal text-gray-400">
              {period === "monthly" ? "/month" : "/year"}
            </span>
          </p>
          <Link
            href={`/signup?bundle=all-access&billing=${period}`}
            className="mt-3 inline-block rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-gray-100"
          >
            Get All-Access
          </Link>
        </div>
      </div>
    </div>
  );
}
