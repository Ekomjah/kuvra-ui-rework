"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * Audit §3.2: hero "Watch demo" on the live site is a dead button —
 * clicking does nothing. This prototype opens an accessible dialog
 * with a 3-step guided tour instead of a fake video player.
 */
export default function WatchDemoDialog() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-7 py-3.5 text-base font-semibold text-gray-900 transition-colors hover:border-gray-500"
      >
        <span aria-hidden="true" className="text-teal-600">▶</span> Watch demo
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Product demo"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                A 90-second tour of Kuvra
              </h2>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close demo"
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              >
                ×
              </button>
            </div>
            <ol className="mt-4 space-y-3 text-sm text-gray-700">
              <li>
                <strong>1. Raise an invoice.</strong> Create it in seconds and send it
                on WhatsApp — VAT is calculated for you.
              </li>
              <li>
                <strong>2. Get paid and reconcile.</strong> Bank sync matches payments
                to invoices automatically.
              </li>
              <li>
                <strong>3. File taxes with confidence.</strong> FIRS-ready reports,
                PAYE and pension schedules for your team.
              </li>
            </ol>
            <p className="mt-4 text-xs text-gray-500">
              Prototype dialog standing in for the live demo video slot (audit §3.2).
            </p>
            <div className="mt-5 flex gap-3">
              <Link
                href="/pricing"
                onClick={() => setOpen(false)}
                className="rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
              >
                Start free trial
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
