import Link from "next/link";
import { COMPARISONS } from "@/lib/compare";
import { getSuite } from "@/lib/suites";

export default function CompareIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-bold text-gray-900">How Kuvra stacks up</h1>
      <p className="mt-3 max-w-2xl text-gray-600">
        Honest side-by-side comparisons — including where the competitor wins.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COMPARISONS.map((c) => (
          <Link
            key={c.slug}
            href={`/compare/${c.slug}`}
            className="rounded-2xl border border-gray-200 p-5 hover:border-teal-600"
          >
            <p className="font-bold text-gray-900">
              Kuvra {getSuite(c.suiteId).name} vs {c.competitor}
            </p>
            <p className="mt-1 text-sm text-gray-600">{c.competitorBlurb}</p>
            <p className="mt-3 text-sm font-semibold text-teal-700">Compare →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
