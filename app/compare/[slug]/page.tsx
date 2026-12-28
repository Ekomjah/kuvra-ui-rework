import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPARISONS, getComparison, tallyRows } from "@/lib/compare";
import { formatNaira, getSuite } from "@/lib/suites";

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export default function ComparePage({ params }: { params: { slug: string } }) {
  const comparison = getComparison(params.slug);
  if (!comparison) notFound();

  const suite = getSuite(comparison.suiteId);
  const tally = tallyRows(comparison.rows);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
        Comparison
      </p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
        Kuvra {suite.name} vs {comparison.competitor}
      </h1>
      <p className="mt-3 text-gray-600">{comparison.competitorBlurb}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border-2 border-teal-600 p-5">
          <p className="font-bold text-gray-900">Kuvra {suite.name}</p>
          <p className="mt-1 text-sm text-gray-600">
            {formatNaira(suite.monthlyPrice)}/month · all {suite.modules.length}{" "}
            modules · 14-day free trial
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 p-5">
          <p className="font-bold text-gray-900">{comparison.competitor}</p>
          <p className="mt-1 text-sm text-gray-600">{comparison.competitorPriceNote}</p>
        </div>
      </div>

      {/* Counts are computed from the rows (live site claimed 7 wins over 6 reasons). */}
      <p className="mt-6 font-semibold text-gray-900">
        {tally.kuvraWins} categories where Kuvra wins · {tally.competitorWins} where{" "}
        {comparison.competitor} wins · {tally.ties} ties
      </p>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="py-2 pr-4 font-semibold text-gray-900">Feature</th>
              <th className="py-2 pr-4 font-semibold text-gray-900">Kuvra {suite.name}</th>
              <th className="py-2 font-semibold text-gray-900">{comparison.competitor}</th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => (
              <tr key={row.feature} className="border-b border-gray-100">
                <td className="py-2 pr-4 font-medium text-gray-900">{row.feature}</td>
                <td className="py-2 pr-4 text-gray-700">
                  {row.kuvra}{" "}
                  {row.winner === "kuvra" && (
                    <span className="sr-only">(Kuvra wins)</span>
                  )}
                </td>
                <td className="py-2 text-gray-700">
                  {row.competitor}{" "}
                  {row.winner === "competitor" && (
                    <span className="sr-only">({comparison.competitor} wins)</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8">
        <Link
          href={`/signup?suite=${suite.id}`}
          className="rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Try Kuvra free
        </Link>{" "}
        <Link href={`/solutions/${suite.id}`} className="ml-3 text-sm font-semibold text-teal-700 hover:underline">
          Read more about {suite.name} →
        </Link>
      </p>
    </div>
  );
}
