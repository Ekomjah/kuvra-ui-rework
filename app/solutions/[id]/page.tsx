import Link from "next/link";
import { notFound } from "next/navigation";
import { formatNaira, getSuite, SUITES } from "@/lib/suites";

export function generateStaticParams() {
  return SUITES.map((s) => ({ id: s.id }));
}

export default function SolutionPage({ params }: { params: { id: string } }) {
  let suite;
  try {
    suite = getSuite(params.id);
  } catch {
    notFound();
  }

  const others = SUITES.filter((s) => s.id !== suite.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
        {suite.name}
      </p>
      <h1 className="mt-2 text-4xl font-bold text-gray-900">{suite.tagline}</h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-600">{suite.description}</p>
      <p className="mt-4">
        <Link
          href={`/signup?suite=${suite.id}`}
          className="rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Start free for 14 days
        </Link>{" "}
        <Link
          href="/pricing"
          className="ml-2 text-sm font-semibold text-teal-700 hover:underline"
        >
          See pricing — from {formatNaira(suite.monthlyPrice)}/month →
        </Link>
      </p>

      <h2 className="mt-12 text-2xl font-bold text-gray-900">
        Everything the {suite.name} includes
      </h2>
      <p className="mt-1 text-gray-500">
        {suite.modules.length} tools in one subscription — no add-ons to buy.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {suite.modules.map((m, i) => (
          <li key={m} className="rounded-xl border border-gray-200 p-4">
            <span className="text-xs font-semibold text-teal-600">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="mt-1 font-semibold text-gray-900">{m}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-xl font-bold text-gray-900">Pairs well with</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        {others.map((other) => (
          <Link
            key={other.id}
            href={`/solutions/${other.id}`}
            className="rounded-xl bg-teal-50 p-4 hover:bg-teal-100"
          >
            <p className="font-semibold text-gray-900">{other.name}</p>
            <p className="text-sm text-gray-600">{other.tagline}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
