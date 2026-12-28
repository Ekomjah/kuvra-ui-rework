"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  roleTitle: string;
  open: boolean;
  onClose: () => void;
}

type Errors = Partial<Record<"name" | "email" | "cvOrWhy", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Careers application dialog.
 * Audit fixes vs live (§3.8): email format validated client-side with a
 * field-specific message, errors wired with aria-invalid +
 * aria-describedby, Escape closes, honeypot hidden from AT.
 * Prototype: submissions are not sent anywhere — success state shows
 * what would have been sent, so the demo never spams a real inbox.
 */
export default function ApplyModal({ roleTitle, open, onClose }: Props) {
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<Record<string, string> | null>(null);
  const [hasFile, setHasFile] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("fullName") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const why = String(data.get("why") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Tell us your name.";
    if (!email) next.email = "We need an email to reply to.";
    else if (!EMAIL_RE.test(email))
      next.email = "That email doesn't look complete — check for a typo.";
    if (!hasFile && why.length < 20)
      next.cvOrWhy =
        "Attach a CV, or write at least a short note (20+ characters) about your experience.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    e.currentTarget.reset();
    setHasFile(false);
    setSubmitted({ name, email, roleTitle });
  };

  const fieldError = (id: string) =>
    errors[id as keyof Errors] ? (
      <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-600">
        {errors[id as keyof Errors]}
      </p>
    ) : null;

  const invalid = (id: keyof Errors) =>
    errors[id] ? ({ "aria-invalid": true, "aria-describedby": `${id}-error` } as const) : {};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Apply for ${roleTitle}`}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">Apply for</p>
            <h2 className="mt-1 text-2xl font-semibold text-gray-900">{roleTitle}</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
          >
            ×
          </button>
        </div>

        {submitted ? (
          <div className="mt-6">
            <p role="status" className="rounded-lg bg-teal-50 p-4 text-sm text-teal-900">
              <strong>Prototype only — nothing was sent.</strong> On the live site this
              would submit {submitted.name}&rsquo;s application ({submitted.email}) for{" "}
              {submitted.roleTitle}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                onClose();
              }}
              className="mt-4 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {Object.keys(errors).length > 0 && (
              <p role="alert" className="text-sm font-medium text-red-700">
                Please check the highlighted fields.
              </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="text-sm font-medium text-gray-800">
                  Full name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Ada Lovelace"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
                  {...invalid("name")}
                />
                {fieldError("name")}
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-gray-800">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
                  {...invalid("email")}
                />
                {fieldError("email")}
              </div>
              <div>
                <label htmlFor="phone" className="text-sm font-medium text-gray-800">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="0801 234 5678"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
                />
              </div>
              <div>
                <label htmlFor="location" className="text-sm font-medium text-gray-800">
                  Where are you based?
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="Lagos, Nigeria"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
                />
              </div>
              <div>
                <label htmlFor="linkedinUrl" className="text-sm font-medium text-gray-800">
                  LinkedIn or GitHub
                </label>
                <input
                  id="linkedinUrl"
                  name="linkedinUrl"
                  type="text"
                  placeholder="github.com/yourname"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
                />
              </div>
              <div>
                <label htmlFor="yearsExperience" className="text-sm font-medium text-gray-800">
                  Years of experience
                </label>
                <input
                  id="yearsExperience"
                  name="yearsExperience"
                  type="number"
                  min={0}
                  max={60}
                  placeholder="3"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
                />
              </div>
            </div>

            <div>
              <label htmlFor="cv" className="text-sm font-medium text-gray-800">
                CV — PDF or Word, up to 8MB
              </label>
              <input
                id="cv"
                name="cv"
                type="file"
                accept=".pdf,.doc,.docx"
                className="mt-1 w-full rounded-lg border border-dashed border-gray-300 px-3 py-4 text-sm"
                onChange={(e) => setHasFile((e.target.files?.length ?? 0) > 0)}
              />
            </div>

            <div>
              <label htmlFor="why" className="text-sm font-medium text-gray-800">
                Why this role? <span className="font-normal text-gray-500">(also: portfolio/demo links)</span>
              </label>
              <textarea
                id="why"
                name="why"
                rows={4}
                placeholder="Tell us how you can help us build Kuvra…"
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5"
                {...invalid("cvOrWhy")}
              />
              {fieldError("cvOrWhy")}
            </div>

            {/* Honeypot: hidden from sighted & AT users alike (audit §3.19). */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
              <p className="text-sm text-gray-500">We read every application.</p>
              <button
                type="submit"
                className="rounded-full bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Submit application
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
