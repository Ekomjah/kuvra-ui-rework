import Link from "next/link";

/**
 * Placeholder for routes outside this prototype's ticket scope.
 * Exists so the footer registry never links to a 404 (Ticket C) —
 * each stub says plainly that the full page is out of scope here.
 */
export default function StubPage({
  title,
  description,
  backHref = "/",
  backLabel = "Kuvra home",
}: {
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
      <p className="mt-3 text-gray-600">{description}</p>
      <p className="mt-6">
        <Link href={backHref} className="font-semibold text-teal-700 hover:underline">
          ← {backLabel}
        </Link>
      </p>
    </div>
  );
}
