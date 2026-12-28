import Link from "next/link";

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Free tools</p>
      <h1 className="mt-2 text-4xl font-bold text-gray-900">Business and tax calculators</h1>
      <p className="mt-3 text-gray-600">
        Quick answers to everyday money questions. Free, no sign-up.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/tools/vat-calculator"
          className="rounded-2xl border border-gray-200 p-6 hover:border-teal-600"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Any country</p>
          <h2 className="mt-1 text-xl font-bold text-gray-900">VAT calculator</h2>
          <p className="mt-1 text-sm text-gray-600">
            Add VAT or GST to a price, or work out the tax inside a total.
          </p>
          <p className="mt-3 text-sm font-semibold text-teal-700">Open →</p>
        </Link>
        <Link
          href="/tools/nigeria/paye-calculator"
          className="rounded-2xl border border-gray-200 p-6 hover:border-teal-600"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Nigeria</p>
          <h2 className="mt-1 text-xl font-bold text-gray-900">PAYE calculator</h2>
          <p className="mt-1 text-sm text-gray-600">
            Monthly tax and take-home pay under the Nigeria Tax Act 2025.
          </p>
          <p className="mt-3 text-sm font-semibold text-teal-700">Open →</p>
        </Link>
        <Link
          href="/tools/wht-calculator"
          className="rounded-2xl border border-gray-200 p-6 hover:border-teal-600"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Nigeria</p>
          <h2 className="mt-1 text-xl font-bold text-gray-900">WHT calculator</h2>
          <p className="mt-1 text-sm text-gray-600">
            Work out withholding tax deducted at source and the net amount payable.
          </p>
          <p className="mt-3 text-sm font-semibold text-teal-700">Open →</p>
        </Link>
      </div>
    </div>
  );
}
