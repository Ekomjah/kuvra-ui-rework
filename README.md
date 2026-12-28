# Kuvra Frontend Fix Pack (prototype)

A working prototype built from a browser audit of [kuvra.ng](https://kuvra.ng/careers)
on 27 Dec 2026. Full findings: [`AUDIT.md`](./AUDIT.md).

This is **not** a redesign and not the production site. It is a small, test-backed
fix pack for the highest-impact frontend issues found during the audit, built to
mirror Kuvra's stated stack (Next.js App Router + TypeScript + Tailwind) so each
fix could be lifted into their real codebase.

## Tickets

| Ticket | Live issue (audit §) | Fix in this prototype | Regression test |
|---|---|---|---|
| A | Frontend Engineer "Apply" button opens nothing; Backend/Sales/General work (§3.1) | Cards + modal both read one role registry (`lib/roles.ts`); every card passes its own role id | `__tests__/roles.test.tsx` clicks **every** role's Apply (incl. Frontend) and asserts the dialog title |
| B | Pricing duplicated in 5+ places and self-contradictory; bundle costs more than its parts while called "Best value"; Yearly toggle dark-on-dark (§3.4–3.5) | One source of truth (`lib/suites.ts`); savings copy computed, never hand-written; radiogroup toggle with `aria-checked` + high-contrast active state | `__tests__/suites.test.ts` (invariants), `__tests__/pricing.test.tsx` (toggle) |
| C | Footer "Security" 404s site-wide; HR page links to dead `/compare/bamboohr-lite` + nonexistent `/compare/payspace`; Help links to non-resolving subdomains (§3.3, §3.6, §3.7) | Route registry (`lib/routes.ts`) generates footer/nav; real `/security` page with reconciled copy; `bamboohr-lite → bamboohr` redirect (next.config); PaySpace comparison actually built; dead subdomain links removed | `__tests__/routes.test.ts` asserts every registered route has a page |
| D | VAT + PAYE calculators silently corrupt input: `-500 → +500`, `-10% → 10%`, `abc → ₦0`, `150%` accepted (§3.14); VAT defaults to UK (§3.15) | Shared discriminated-result parser (`lib/money.ts`); inline errors via `aria-describedby`; nothing computes on bad input; VAT defaults to Nigeria | `__tests__/money.test.ts` (exact live cases + both published worked examples as golden tests) |
| E | Hero "Watch demo" is a dead button (§3.2) | Accessible dialog with a 3-step tour (no fake video player) | `__tests__/watch-demo.test.tsx` |
| — | Careers modal submitted malformed emails to the API (422); errors not wired to fields (§3.8) | Client-side email validation, `aria-invalid`/`aria-describedby`, Escape-to-close, honeypot hidden from AT | `__tests__/roles.test.tsx` (ApplyModal suite) |

## Run it

```bash
npm install
npm test          # 26 tests, 6 files
npm run build     # production build — 30 routes
npm run start     # http://localhost:3100
npm run dev       # development
```

## Verified results

- **Tests:** 29/29 pass (`npm test`), including the WHT calculator's
  worked-example and bad-input cases.
- **Build:** `next build` passes; 30 routes prerendered; First Load JS ≈ 91–99 KB per page.
- **CSS payload:** the single generated stylesheet is **15,475 bytes** vs the live
  marketing site's **2,090,749-byte** decoded CSS bundle (≈135× smaller).
  Caveat, stated plainly: this prototype implements a subset of pages, so the
  honest claim is "per-route CSS for these surfaces," not a like-for-like site
  total. The audit point stands: a 2.09 MB shared stylesheet is parse cost on
  exactly the low-end devices and patchy networks Kuvra targets.
- **Live clone checks:** `/`, `/careers`, `/pricing`, `/security`, `/compare/payspace`
  return 200; `/compare/bamboohr-lite` 308-redirects to `/compare/bamboohr`.

## Pricing decision log (Ticket B)

Canonical values are taken from the live `/pricing` page (27 Dec 2026):
Finance ₦4,000/₦42,000, Retail ₦5,000/₦50,000, HR ₦5,000/₦50,000,
Purchasing ₦5,000/₦50,000. Two conflicts need a product decision before this
lands on the real site — the point of the ticket is that they become one-line
decisions in `lib/suites.ts` instead of copy edits scattered across five pages:

1. Purchasing is "Custom pricing / talk to sales" on `/solutions/enterprise` and
   in the nav dropdown, but ₦5,000 on `/pricing`. Prototype follows `/pricing`.
2. The live bundle (₦25,000/mo, ₦220,000/yr) was **above** the sum of its parts
   (₦19,000/mo, ₦192,000/yr) while labelled "Best value". Prototype reprices it
   to ₦17,000/mo / ₦170,000/yr and the invariant is test-enforced
   (`bundle < sum(parts)`), so the claim can never silently break again.
   The "Save up to 17%" headline is computed from the data (max yearly saving
   is 16.7% → 17%), not hand-written.

## What this prototype deliberately is not

- No auth, no real application submission (the careers modal shows a
  "prototype only — nothing was sent" success state; it never spams a real inbox).
- Marketing-page subset only; app/dashboard, CMS guides content, and the
  developers sandbox are out of scope (the audit calls the live developers page
  excellent — don't touch it).
- No Lighthouse run yet — next step is a Slow-4G before/after on the CSS split,
  using the same lab setup as the Tributary measurements in the CV.

## Suggested follow-ups (in order)

1. Slow-4G Lighthouse pass + screenshots for the application packet.
2. Deploy (Vercel/Cloudflare) and record a 2-minute walkthrough (apply flow,
   pricing toggle, calculator error states).
3. Stretch feature: a WHT calculator in the VAT/PAYE pattern (Ticket D parser
   reused), with worked example + tests.
4. Send the packet: repo + demo links in the careers form's "Why this role?"
   field (there is no portfolio field), via **Get in touch → General
   application** until the live Frontend-role button is fixed.

## Draft "Why this role?" text (paste-ready)

> Frontend engineer with 3+ years building React/Next.js (App Router) and
> TypeScript apps, focused on interface quality on slow connections. Recent work:
> Tributary (tributaries.tech) — a Next.js feed reader designed for patchy
> networks (0.9s LCP / 0 CLS on Slow 4G lab tests), with a documented design
> system (keyboard access, visible focus, reduced-motion support) and typed API
> contracts covered by 600+ tests; Captura — image payload cut 40% via
> optimised variants; Penny Wise — led a team of 6 shipping a finance-literacy
> platform. I tested Kuvra in the browser and built a small fix pack for a few
> issues I hit (the Frontend-role Apply button didn't open for me, hence this
> general form): <repo/demo links>. I'd love to help shape the design system
> and keep Kuvra fast on the networks its customers actually have. Portfolio:
> <link> · GitHub: github.com/ekomjah
