import Link from "next/link";
import { SUITES } from "@/lib/suites";

export default function FeaturesPage() {
  const totalModules = SUITES.reduce((n, s) => n + s.modules.length, 0);
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-bold text-gray-900">Every feature, grouped by what you actually need</h1>
      <p className="mt-3 text-gray-600">
        {totalModules} modules across {SUITES.length} focused solutions. (Counts are
        computed from lib/suites.ts — the live page said “29+ modules across 6
        solutions” above a 4-solution list.)
      </p>
      <div className="mt-8 space-y-8">
        {SUITES.map((suite) => (
          <section key={suite.id} aria-labelledby={`feat-${suite.id}`}>
            <h2 id={`feat-${suite.id}`} className="text-xl font-bold text-gray-900">
              {suite.name}
            </h2>
            <p className="text-sm text-gray-500">
              {suite.tagline}{" "}
              <Link href={`/solutions/${suite.id}`} className="font-semibold text-teal-700 hover:underline">
                Learn more →
              </Link>
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {suite.modules.map((m) => (
                <li key={m} className="rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-800">
                  {m}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
