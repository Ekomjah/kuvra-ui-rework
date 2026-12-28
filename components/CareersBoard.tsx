"use client";

import { useState } from "react";
import ApplyModal from "@/components/ApplyModal";
import { GENERAL_ROLE_ID, ROLES, type Role } from "@/lib/roles";

/**
 * Ticket A regression surface: every card's Apply button passes its
 * own role id (from the same ROLES array the modal reads) — including
 * Frontend Engineer, whose button was dead on the live site.
 */
export default function CareersBoard() {
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);
  const selectedRole: Role | undefined = ROLES.find((r) => r.id === selectedRoleId);
  const dialogTitle =
    selectedRoleId === GENERAL_ROLE_ID
      ? "General application"
      : (selectedRole?.title ?? "");

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-3">
        {ROLES.map((role) => (
          <article
            key={role.id}
            className="flex flex-col rounded-2xl border border-gray-200 p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
              {role.department}
            </p>
            <h3 className="mt-1 text-xl font-bold text-gray-900">{role.title}</h3>
            <p className="mt-1 text-sm text-gray-500">
              {role.location} · {role.type} · {role.level}
            </p>
            <p className="mt-3 text-sm text-gray-700">{role.summary}</p>
            <h4 className="mt-4 text-sm font-semibold text-gray-900">What you&rsquo;ll do</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">
              {role.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h4 className="mt-4 text-sm font-semibold text-gray-900">We&rsquo;re looking for</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">
              {role.lookingFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <button
                type="button"
                onClick={() => setSelectedRoleId(role.id)}
                className="rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Apply
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-teal-50 p-6 text-center">
        <h3 className="text-lg font-bold text-gray-900">Don&rsquo;t see your role?</h3>
        <p className="mx-auto mt-2 max-w-xl text-sm text-gray-700">
          We&rsquo;re always open to hearing from talented people. Tell us how you can
          help us build Kuvra and we&rsquo;ll get back to you.
        </p>
        <button
          type="button"
          onClick={() => setSelectedRoleId(GENERAL_ROLE_ID)}
          className="mt-4 rounded-full border border-teal-700 px-6 py-3 text-sm font-semibold text-teal-800 hover:bg-teal-100"
        >
          Get in touch
        </button>
      </div>

      <ApplyModal
        roleTitle={dialogTitle}
        open={selectedRoleId !== null}
        onClose={() => setSelectedRoleId(null)}
      />
    </div>
  );
}
