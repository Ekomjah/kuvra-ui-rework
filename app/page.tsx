import Link from "next/link";
import WatchDemoDialog from "@/components/WatchDemoDialog";
import { BUNDLE, SUITES, bundleSaving, formatNaira } from "@/lib/suites";

export default function HomePage() {
  const saving = bundleSaving("monthly");

  return (
    <div>
      {/* Hero — CTAs above the fold; Watch demo opens a dialog (Ticket: dead button). */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-16 text-center sm:pt-24">
        <h1 className="mx-auto max-w-3xl text-4xl font-medium tracking-tight text-gray-900 sm:text-6xl">
          Run your whole business in one place.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-gray-600">
          Invoices, stock, payroll and tax behind one login. Start with whichever one
          is costing you your evenings.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/pricing"
            className="rounded-full bg-gray-900 px-7 py-3.5 text-base font-semibold text-white hover:bg-gray-800"
          >
            Start free trial
          </Link>
          <WatchDemoDialog />
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-gray-500">
          <li>No accounting knowledge needed</li>
          <li>14-day free trial — no credit card</li>
          <li>Local tax rules built in</li>
        </ul>
      </section>

      {/* Solutions — rendered from lib/suites.ts, the single source of truth. */}
      <section className="mx-auto max-w-6xl px-4 pb-16" aria-labelledby="solutions-heading">
        <h2 id="solutions-heading" className="text-center text-3xl font-bold text-gray-900">
          Start where the work hurts most
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-gray-600">
          Four solutions, each complete on its own. (Prototype note: the live site
          variously says four and six — this page reads one source, so the count
          cannot drift.)
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SUITES.map((suite) => (
            <article key={suite.id} className="rounded-2xl border border-gray-200 p-5">
              <h3 className="font-bold text-gray-900">{suite.name}</h3>
              <p className="mt-1 text-sm font-medium text-gray-500">{suite.tagline}</p>
              <p className="mt-2 text-sm text-gray-700">{suite.description}</p>
              <p className="mt-3 text-sm text-gray-500">
                <span className="font-semibold text-teal-700">From {formatNaira(suite.monthlyPrice)}/mo</span>
              </p>
              <p className="mt-1 text-xs text-gray-500">Includes: {suite.includesLabel}</p>
              <Link
                href={`/solutions/${suite.id}`}
                className="mt-4 inline-block text-sm font-semibold text-teal-700 hover:underline"
              >
                See how it works →
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-gray-600">
          {BUNDLE.name}: {formatNaira(BUNDLE.monthlyPrice)}/mo for every suite —{" "}
          <strong>save {formatNaira(saving.amount)}/mo</strong> vs buying separately.{" "}
          <Link href="/pricing" className="font-semibold text-teal-700 hover:underline">
            See pricing →
          </Link>
        </p>
      </section>

      {/* Before / With */}
      <section className="bg-gray-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold text-gray-900">What you stop doing.</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              ["Sales written in a notebook, totalled on Sunday night.", "Every sale posts itself the moment it rings."],
              ["A second spreadsheet, kept only to know what cash you have.", "Cash position on the dashboard before you pay staff."],
              ["Supplier receipts in a bag until VAT is due.", "Snap the receipt and it files itself by category."],
              ["PAYE and pension worked out on a calculator each month.", "Payroll runs off the same records, deductions included."],
            ].map(([before, after]) => (
              <div key={before} className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-red-500">Before</p>
                <p className="mt-1 text-gray-700">{before}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-teal-600">With Kuvra</p>
                <p className="mt-1 text-gray-700">{after}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fix-pack callout */}
      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="fixpack-heading">
        <h2 id="fixpack-heading" className="text-2xl font-bold text-gray-900">
          About this prototype
        </h2>
        <p className="mt-2 max-w-3xl text-gray-600">
          A fix pack built from a browser audit of kuvra.ng (27 Dec 2026): working
          role-specific Apply buttons, one pricing source of truth, dead-link fixes, a{" "}
          <Link className="font-semibold text-teal-700 hover:underline" href="/security">
            /security page
          </Link>
          , and calculators that reject bad input instead of silently changing it.{" "}
          <Link className="font-semibold text-teal-700 hover:underline" href="/careers">
            Try the Frontend Engineer application →
          </Link>
        </p>
      </section>
    </div>
  );
}
