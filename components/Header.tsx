"use client";

import Link from "next/link";
import { useState } from "react";
import { getSuite, SUITES } from "@/lib/suites";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl font-bold tracking-tight text-teal-700">
          Kuvra
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          <div className="relative">
            <button
              type="button"
              aria-expanded={solutionsOpen}
              aria-haspopup="true"
              onClick={() => setSolutionsOpen((v) => !v)}
              className="rounded px-2 py-1 text-sm font-medium text-gray-700 hover:text-teal-700"
            >
              Solutions ▾
            </button>
            {solutionsOpen && (
              <div className="absolute left-0 top-full z-50 mt-2 w-72 rounded-lg border border-gray-200 bg-white p-3 shadow-xl">
                {SUITES.map((suite) => (
                  <Link
                    key={suite.id}
                    href={`/solutions/${suite.id}`}
                    onClick={() => setSolutionsOpen(false)}
                    className="block rounded px-2 py-2 hover:bg-teal-50"
                  >
                    <span className="text-sm font-semibold text-gray-900">
                      {getSuite(suite.id).name}
                    </span>
                    <span className="block text-xs text-gray-500">{suite.tagline}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link className="text-sm font-medium text-gray-700 hover:text-teal-700" href="/pricing">
            Pricing
          </Link>
          <Link className="text-sm font-medium text-gray-700 hover:text-teal-700" href="/about">
            About
          </Link>
          <Link className="text-sm font-medium text-gray-700 hover:text-teal-700" href="/tools">
            Resources
          </Link>
          <Link className="text-sm font-medium text-gray-700 hover:text-teal-700" href="/partners">
            Partner with us
          </Link>
          <Link className="text-sm font-medium text-gray-700 hover:text-teal-700" href="/contact">
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link className="text-sm font-medium text-gray-700 hover:text-teal-700" href="/login">
            Sign In
          </Link>
          <Link
            href="/pricing"
            className="rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
          >
            Start Free Trial
          </Link>
        </div>

        {/* Mobile toggle — audit §3.19: this button must have a name. */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="p-2 text-gray-700 lg:hidden"
        >
          <span aria-hidden="true" className="text-2xl leading-none">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile" className="border-t border-gray-100 px-4 py-3 lg:hidden">
          <ul className="space-y-1">
            {SUITES.map((suite) => (
              <li key={suite.id}>
                <Link
                  className="block rounded px-2 py-2 text-sm font-medium text-gray-800 hover:bg-teal-50"
                  href={`/solutions/${suite.id}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {suite.name}
                </Link>
              </li>
            ))}
            {[
              ["/pricing", "Pricing"],
              ["/about", "About"],
              ["/guides", "Business Guides"],
              ["/help", "Help Center"],
              ["/tools", "Free Tax Calculators"],
              ["/developers", "API & integrations"],
              ["/partners", "Partner with us"],
              ["/contact", "Contact"],
              ["/login", "Sign In"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link
                  className="block rounded px-2 py-2 text-sm font-medium text-gray-800 hover:bg-teal-50"
                  href={href}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/pricing"
            className="mt-3 block rounded-full bg-teal-700 px-5 py-3 text-center text-sm font-semibold text-white"
            onClick={() => setMenuOpen(false)}
          >
            Start Free Trial
          </Link>
        </nav>
      )}
    </header>
  );
}
