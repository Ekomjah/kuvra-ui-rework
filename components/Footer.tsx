import Link from "next/link";
import { routesByGroup } from "@/lib/routes";

const GROUPS = ["Solutions", "Product", "Company", "Support", "Legal"] as const;

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-6">
        <div>
          <p className="text-xl font-bold text-teal-400">Kuvra</p>
          <p className="mt-2 text-sm">
            Four focused solutions for growing businesses — Finance, Retail, HR, and
            Purchasing. Pick what you need today, add more as you grow.
          </p>
          <a className="mt-3 block text-sm text-teal-300 hover:underline" href="mailto:write2kuvra@gmail.com">
            write2kuvra@gmail.com
          </a>
        </div>
        {GROUPS.map((group) => (
          <nav key={group} aria-label={group}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              {group}
            </h3>
            <ul className="mt-3 space-y-2">
              {routesByGroup(group).map((route) => (
                <li key={route.path}>
                  <Link className="text-sm hover:text-white" href={route.path}>
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-gray-800">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs">
          © 2026 Kuvra Technologies Ltd. All rights reserved. (Prototype fix pack — not
          the production site.)
        </p>
      </div>
    </footer>
  );
}
