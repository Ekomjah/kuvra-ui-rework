import Link from "next/link";

/**
 * Ticket C: /security was linked in every page footer but returned 404.
 * This page is prototype copy reconciled to statements on the live
 * Privacy page — it deliberately makes NO certification claims
 * (SOC 2 / ISO 27001 / GDPR badge claims on the live site should only
 * be published with evidence behind them).
 */
export default function SecurityPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-bold text-gray-900">Security at Kuvra</h1>
      <p className="mt-4 text-gray-600">
        Your business records — invoices, payroll, tax data — are the most sensitive
        thing in your company. This page explains how we protect them. For how we
        handle personal data generally, see our{" "}
        <Link href="/privacy" className="font-semibold text-teal-700 hover:underline">
          Privacy Policy
        </Link>
        .
      </p>

      <h2 className="mt-10 text-2xl font-bold text-gray-900">Encryption</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-700">
        <li>
          <strong>At rest:</strong> business data is encrypted with 256-bit AES.
        </li>
        <li>
          <strong>In transit:</strong> connections use TLS 1.3 with HSTS.
        </li>
        <li>
          <strong>Bank credentials</strong> are never stored in plain text; bank sync
          goes through licensed open-banking providers (Mono / Okra) with scoped,
          revocable consent.
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-bold text-gray-900">Access control</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-700">
        <li>Role-based permissions per workspace — staff only see what their role allows.</li>
        <li>Every sensitive action is written to a per-user activity log.</li>
        <li>API keys are scoped, shown once, stored as hashes, and rotatable without downtime.</li>
        <li>Two-factor authentication is supported on accounts.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-bold text-gray-900">Payments & integrations</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-700">
        <li>Card payments are processed by PCI-DSS-certified providers (Flutterwave); card data never touches our servers.</li>
        <li>Webhooks are signed (HMAC) so receivers can verify deliveries.</li>
        <li>Automated assistants (MCP) can never void or delete records, whatever access is approved.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-bold text-gray-900">Reporting a vulnerability</h2>
      <p className="mt-3 text-gray-700">
        Found something? Email{" "}
        <a href="mailto:write2kuvra@gmail.com" className="font-semibold text-teal-700 hover:underline">
          write2kuvra@gmail.com
        </a>{" "}
        with reproduction steps. We review every report, fix confirmed issues quickly,
        and credit responsible researchers with permission.
      </p>
      <p className="mt-6 rounded-lg bg-teal-50 p-4 text-sm text-teal-900">
        Prototype note: this page exists because /security 404&rsquo;d on the live site
        (audit §3.3). Certification badges should return only when the underlying
        audits are complete — the practices above come first.
      </p>
    </div>
  );
}
