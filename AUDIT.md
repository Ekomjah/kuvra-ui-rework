# Kuvra Frontend Engineer application — site audit, CV fit, and value-artifact plan

Date of testing: 27 Dec 2026 (Africa/Lagos)
Method: OpenCode browser (real Brave tab), desktop + 390×844 mobile emulation. Walked every public route in sitemap.xml, robots.txt app routes, nav/footer dropdowns, rebuilt interactions (pricing toggle, VAT/PAYE calculators, login/signup validation, contact/partner/careers forms, chat, help FAQ, guides filters, developers Try-it sandbox), dead-link crawl, and a11y/performance DOM audits. Forms were only submitted empty/invalid — no account created, no real application, no support message sent.

> Note on location: this file was written to the plan directory because plan mode forbids writing to `repos/`. Switch to build mode to move it to `/home/ekomjah/Desktop/repos/kuvra-frontend-application-audit.md` and start implementation.

---

## 0. TL;DR decision

**Do not do a full landing-page redesign.** It is the most generic, time-consuming, presumptuous option, and it does not map to the job spec. Kuvra's founders already do frontend; a pretty redesign clone proves taste but not production judgment.

**Do this instead — the value artifact (in priority order):**

1. **Submit now, via "Get in touch → General application"** (see §1 — the intended Frontend Apply button is broken). Don't wait for the artifact.
2. **Build a small, PR-ready "Frontend Fix Pack" prototype** (own repo/demo): fix the broken Frontend-role Apply routing, pricing single-source-of-truth + toggle contrast, dead `/security` + compare links via a route registry, and a shared calculator input parser. Each fix with a failing→passing test (Vitest/Testing Library + a Playwright check), before/after screenshots, and a 1-page repro/audit note (condensed version of §3 below).
3. **Stretch (only if MVP ships fast):** one new feature that reuses their own patterns — a **WHT calculator** next to VAT/PAYE (they have a WHT guide and FAQ but no tool), with worked example, disclaimer, and edge-case tests. This proves feature-building on their stack patterns, not just bug-fixing.
4. **Performance proof woven through all of it:** Slow-4G Lighthouse before/after, because their spec explicitly says "Optimize for Core Web Vitals — Kuvra runs on patchy networks" and that is your strongest CV evidence.

That package maps 1:1 to their duties: Next.js apps, Figma→accessible components, CWV on patchy networks, design system, pairing on data contracts. A redesign maps to none of those sentences.

---

## 1. The role (kuvra.ng/careers, read in browser)

**Frontend Engineer — Lagos / Remote (Africa), Full-time, Mid to Senior.** Engineering.

What you'll do:
- Build & maintain Next.js apps (marketing site + dashboard)
- Translate Figma designs to responsive, accessible React components
- Optimize for Core Web Vitals — Kuvra runs on patchy networks
- Help shape our design system & component library
- Pair with backend engineers on data contracts

We're looking for:
- 3+ years of production React / Next.js experience
- Strong TypeScript fundamentals; comfortable with App Router
- Eye for visual detail + obsessive about UX micro-interactions
- Tailwind CSS power user (or willing to be one)
- Bonus: React Native experience for cross-platform work

Team context (from /about): small Lagos team. Dennis Shaba (Founder/CEO, backend/architecture), Obadoba Yunusa (Co-founder/CTO, "builds and maintains frontend interfaces"), Kelvin Mansi (Co-founder/COO, "handles frontend development"). You would be augmenting founders doing frontend part-time — ownership is wide, exactly the pitch your Penny Wise team-lead bullet fits.

**Application mechanics (important):** The role "Apply" buttons open a modal (Full name*, Email*, Phone, Where are you based?, LinkedIn or GitHub, Years of experience, CV upload PDF/Word ≤8MB, "Why this role?"). There is **no Portfolio URL field** — portfolio/repo/demo links must go in "Why this role?" or the LinkedIn/GitHub field. And, critically:

> **The Frontend Engineer Apply button is broken.** Clicked twice (ref + selector) — no dialog, no navigation. Backend Apply ✅, Sales Apply ✅, and "Get in touch → General application" ✅ all open correctly titled dialogs. So apply via General application and mention you did so because the Frontend button appears not to open — politely, once, as evidence you actually tested the product.

---

## 2. Site map — everything that exists

Public sitemap (50 URLs, **all returned 200** on crawl): `/`, `/solutions`, `/solutions/finance|inventory|team|enterprise`, `/pricing`, `/features`, `/compare` + 10 compares (quickbooks, wave, zoho-books, loyverse, square, vend, seamlesshr, bamboohr, sap, oracle-netsuite, sage-enterprise), `/guides` + 15 guides, `/tools`, `/tools/vat-calculator`, `/tools/nigeria/paye-calculator`, `/developers`, `/offline-app`, `/mobile-app`, `/about`, `/contact`, `/help`, `/careers`, `/partners`, `/signup`, `/privacy`, `/terms`.

Robots-disclosed app surface (not in sitemap): `/app/` (+`/app/billing`), `/onboarding/`, `/accept-invite/`, `/payment/`, `/sign/`, `/share/`, `/forms/`, `/invoices/`, `/lead-form/`, `/settings/`, `/checkout/`, `/auth/` (incl. `/auth/forgot-password` ✅200), `/api-access/`, `/oauth/`, `/embed/`, `/booking/`, `/offers/`, `/survey/`, `/references/`, `/exit-interview/`, `/disciplinary-action/`, `/asset-assignment/`, `/vendor-portal/`, `/volunteer-portal/`, `/report-suspicious`, `/donate/subscriptions/`, API at `api.kuvra.ng` (`/api/connect/v1/*`, MCP at `/mcp`).

Also linked: `status.kuvra.ng`, `kb.kuvra.ng` (both dead, §3), real App Store / Google Play links (`com.kuvra.app` — mobile app is real, so React Native bonus is real), Instagram/TikTok.

Strengths worth preserving (say this in the application — you noticed what's good):
- Developers page is genuinely excellent: scoped keys, idempotency, webhook verification code, error contracts, a working **Try-it sandbox drawer** (ran GET /products → 200 in 69ms with sample data, client-side, honestly labelled), MCP connector story.
- Calculators have worked examples, band tables, "not tax advice" disclaimers. PAYE logic reproduces its own worked example exactly; pension/NHF checkboxes correctly change PAYE.
- Guides: real content, prev/next, category filters work. 404 page is helpful (dashboard/billing/solutions/help shortcuts).
- Login validation + generic "Invalid email or password" (no account enumeration). Partners form has proper per-field validation.
- Mobile responsive is clean: no horizontal overflow on home/pricing/careers/PAYE/developers at 390px; mobile menu is tidy.
- A11y baseline is decent: single H1, images all have alt, inputs labelled, `prefers-reduced-motion` disables CSS animations (verified), careers dialog closes on Escape and is properly labelled.

---

## 3. Bug bounty findings (prioritised)

Confidence: **[verified]** = reproduced in browser · [observed] = seen once, plausible · [judgment] = opinion/recommendation.

### P0/P1 — conversion & trust (these lose customers and applicants)

1. **[verified] Frontend Engineer "Apply" button does nothing.** Backend/Sales/General dialogs open; Frontend opens nothing (2 attempts). Blocks the exact application you want to send.
2. **[verified] Hero "Watch demo" button is dead.** Plain `<button>`, click produces no dialog/video/navigation. It's the secondary CTA on every homepage load.
3. **[verified] Footer "Security" → `/security` returns 404** (every page footer; console 404 on `_rsc` prefetch too). Worst possible 404 given footer badges claim "SOC 2 Aligned / GDPR Ready" while Privacy claims "ISO 27001 certification… penetration testing" — reconcile all trust claims to match evidence.
4. **[verified] Pricing does not add up — the "Best value" bundle costs more than its parts.**
   - Suites monthly: ₦4,000 + ₦5,000 + ₦5,000 + ₦5,000 = **₦19,000**, but All-Access Bundle is **₦25,000/mo "Best value"**.
   - Yearly: ₦42,000 + ₦50,000×3 = **₦192,000**, bundle **₦220,000/yr**.
   - "YearlySave up to 17%": Finance saves 12.5%, bundle saves 26.7% — the headline number matches neither consistently.
   - Purchasing is ₦5,000/mo + "Start free trial" on /pricing, but "CUSTOM / Talk to us / book a scoping call" in the nav dropdown and on /solutions/enterprise.
   - Finance is ₦4,000/8 modules on /pricing+/features, but "₦5,000/month · all 12 Finance modules" on /compare/quickbooks.
   - "6 solutions · 30+ modules" (nav dropdown), "29+ modules across 6 focused solutions" (/features), "six Suites" (careers Backend/Sales copy) vs **4 solutions** everywhere else.
   Root cause is clearly duplicated hard-coded strings instead of one pricing/suite source of truth. This is your Fix Pack ticket #1.
5. **[verified] Pricing Monthly/Yearly toggle active state is broken-looking:** after clicking Yearly, prices update correctly (links get `billing=yearly`) but the pill still shows Monthly dark-selected and "Yearly" becomes dark text on dark background — nearly unreadable.
6. **[verified] Dead compare links from /solutions/team:** `/compare/bamboohr-lite` → 404 (real route: `/compare/bamboohr`) and `/compare/payspace` → 404 (no such page; HR page also advertises a PaySpace comparison that doesn't exist in the compare index). Also /compare/quickbooks header says "7 categories where Kuvra wins" but lists 6 reasons.
7. **[verified] Help Center dead subdomains:** "Check Status Page" → `status.kuvra.ng` and "Visit Knowledge Base" → `kb.kuvra.ng` both fail DNS (`ERR_NAME_NOT_RESOLVED`).
8. **[observed] Careers modal validation lets a bad email reach the server:** name + `not-an-email` + short note submitted → API `POST /api/v1/public/careers/apply` returned **422** (console capture). Error shown was generic, with no field-specific email message and no `aria-invalid`/`aria-describedby` association.
9. **[observed] Contact form has zero `required` attributes and empty submit shows no visible error** (silent failure from the user's seat). Contrast: login and partners forms validate well — the patterns just weren't shared.
10. **[verified] Signup password rule contradicts itself three ways:** helper text "eight or more characters with a mix of cases and a number" vs placeholder "At least 6 characters" vs live error "Password must be at least 6 characters". Also empty signup submit shows no messages, while a filled mismatched submit does.

### P2 — UX, performance, accessibility

11. **[verified] One 2.09 MB (decoded) CSS bundle** (`/_next/static/css/66533e91593b77b4.css`, Brotli on the wire, immutable-cached) is loaded on marketing pages — i.e. the whole app's Tailwind surface parsed by low-end Android phones on patchy networks, the exact constraint their spec names. JS resources ≈600KB across chunks. Home nav→DCL 566ms/load 796ms on a fast connection here masks the real cost. **This is your CWV differentiator ticket.**
12. **[observed] Scroll-reveal sections render at opacity 0** until IntersectionObserver fires — full-page capture shows blank "Before/With Kuvra", testimonials, FAQ and final-CTA sections. Fine with JS; invisible without it / if IO fails.
13. **[verified] Fixed chat pill covers content:** it physically blocked a Developers "Try it" button click (Playwright: "Chat with us subtree is on top of it"), and covers PAYE form fields on mobile while scrolling. Desktop pill is also very large. Chat dialog and Try-it drawer do **not** close on Escape (careers modal does).
14. **[verified] Calculator parsers silently corrupt input (both tools, same helper):** VAT: `-500` → treated as +500 total; rate `-10` → 10%; rate `150%` accepted; `abc` → ₦0.00 with no message. PAYE: basic `-100000` → gross includes +₦100,000. No inline validation messages anywhere in either calculator. (Core math is otherwise correct — see §2.)
15. **[verified] VAT calculator defaults to United Kingdom (20%)** on a Nigeria-first product. Selecting Nigeria correctly switches to 7.5% — it's a default-choice problem, not a math bug.
16. **[verified] /solutions/team content bugs:** module numbering goes 01…09, **010, 011, 012, 013, 014**; "NSITF — Industrial Training Fund tracked" (NSITF ≠ ITF; factual error in a compliance pitch).
17. **[observed] `/app` flashes the unauthenticated app shell** ("Select Business / Your apps / NOT YOURS YET") before redirecting to /login, and fires a 401 notifications request. No data leaked in testing, but it's an auth-flash/FOUC-[judgment] worth gating server-side.
18. **[verified] `/offline-app` is an orphan:** bare "Open from Dashboard" page, no nav/footer/explanation, yet it's in the sitemap at priority 0.6.
19. **[verified] A11y nits:** header hamburger icon button has no accessible name (the one unnamed button in the audit); footer headings skip H2→H4; honeypot textboxes are exposed to assistive tech as "Leave this field empty" (contact + careers). Positives in §2 outweigh these — fix in passing.
20. **[verified] Homepage hero CTAs sit below the fold** at a 593px-tall desktop viewport (Start free trial / Watch demo require scroll). Decorative Christmas banner + snowflakes still live on 27 Dec [judgment: seasonal, fine — but hero space is precious].
21. **[observed] Small stuff:** guides category filter works but isn't URL-synced (not shareable/back-friendly); Try-it drawer PATH input visually overlaps its prefix (`?limit=5` box over `/api/connect/v1/products`); Finance module list on home truncates to "…and 4 more" with no expander; testimonial carousel shows 4-dot pagination for 6 testimonials (3-per-view desktop, so arithmetically consistent — just confusing).

---

## 4. Your CV vs this role — honest fit matrix

CV: Ekomjah Denis, "Frontend Engineer". 3+ yrs React/Next.js/TypeScript claimed; 5+ portfolio projects; 50+ merged PRs. Skills: TS/JS/SQL/Python/Go; React, Next.js (App Router), Tailwind, TanStack Query, Redux, Zustand, Figma; responsive/a11y/performance/design systems, Vitest + Testing Library; Node/Express/Hono/FastAPI; Postgres/Prisma/Mongo/SQLite/MySQL/DynamoDB; AWS, Cloudflare, Docker, CI/CD, Git. Projects: **Tributary** (Next.js App Router feed reader + React Flow; 0.9s LCP / 0 CLS Slow-4G lab, Lighthouse 100; documented design system w/ keyboard shortcuts, visible focus, reduced-motion; typed API contracts, 600+ tests/33 routes), **Captura** (React/TS SaaS, OCR; 20 users/~400 screenshots; 40% image payload cut via WebP/JPEG variants; background processing 60s→<30s), **Penny Wise** (team lead of 6, financial-literacy platform for children; JWT auth, offline-tolerant sync). Education: University of Uyo, Mechanical Engineering, 2025–Present. Writes on Dev.to. Uses Claude Code daily.

| JD requirement | Your evidence | Verdict |
|---|---|---|
| Next.js 14 + Marketing + dashboard, App Router | Next.js (App Router) named; Tributary is exactly this architecture | ✅ Strong |
| Strong TypeScript | Lead language; typed contracts bullet | ✅ Strong |
| Tailwind power user | Named in skills + 2 projects | ✅ Strong |
| Core Web Vitals on patchy networks | Tributary: 0.9s LCP, 0 CLS, Slow-4G, prefetch-respects-data-saver, lazy images; Captura: −40% payload | ✅ **Your best differentiator — lead with it** |
| Figma → responsive, accessible components | Figma in skills; a11y specifics (keyboard, focus, reduced motion) in Tributary | 🟡 Claim present, example thin — name one Figma→component story with a link |
| Design system / component library | "Documented design system: Button, Input, Popover, Dialog" | ✅ Good — link the docs/storybook |
| Pair with backend on data contracts | Typed Next↔FastAPI contracts; Node/Express/SQL also in skills | ✅ Strong |
| 3+ years **production** React/Next | Summary claims 3+ yrs, but CV has **no employment history, no project dates**; evidenced users = Captura's 20. Education says 2025–Present. | 🔴 **Biggest filter risk — see §5** |
| React Native (bonus) | Absent from CV (mobile app is real: `com.kuvra.app`) | 🟡 Bonus only; don't fake it |
| Fintech/payments domain (Flutterwave/Mono in their stack) | Penny Wise is finance-adjacent (no payments); no Flutterwave/Mono/Paystack anywhere | 🟡 Gap — the WHT-calculator stretch + pricing fixes close this |
| Lagos/Remote (Africa), full-time | Based in Nigeria (Uyo); CV doesn't state location/availability/remote readiness | 🟡 Say it explicitly; address study-vs-full-time head-on |
| Ownership, ship fast, small team | Penny Wise team-lead-of-6; "ship daily" Tributary cadence; 50+ PRs | ✅ Good |

Score if a founder reads it carefully: **strong interview, risky screen-out.** The work matches; the *proof of production years* is what will lose you the filter — fixable on paper without inventing a job (§5), and fixable in fact within a week via the Fix Pack (§6).

---

## 5. CV improvements (in order of impact)

1. **Add an Experience section — honestly labelled.** If there's no employment, use "Experience" with freelance/contract/open-source/client work, each with **dates, role, live link, user/outcome numbers**. If Tributary/Captura/Penny Wise are the experience, repeat them there as roles (e.g. "Tributary — Creator & maintainer, 2024–present, live at tributaries.tech") instead of only under "Selected Projects". A recruiter reads "no experience section + education 2025–Present + '3+ years'" as inflation risk. Reframe the claim to what's true: "3+ years building production-style React/Next.js apps…" with the timeline visible.
2. **Date every project and put a link on every project heading** (live demo + source). Add a Lighthouse/CWV report screenshot or link for Tributary — "100 Performance" is exactly the claim people distrust without the artefact.
3. **State location + availability up top:** "Uyo, Nigeria · Remote (Africa) · Available full-time". One line kills three silent objections (Lagos/Remote eligibility, timezone, student status).
4. **Push a Kuvra-tailored skills order.** For this application: Frontend (Next App Router, TS, Tailwind, TanStack, Figma) → UI Quality (CWV, a11y, design systems, Vitest/Testing Library) → Backend-for-pairing (Node/Express, REST contracts, Postgres/Prisma). Demote or drop Go/FastAPI/Dynamo/Terraform from the tailored copy — breadth currently dilutes senior-frontend signal. (Keep the full version for backend-leaning roles.)
5. **Quantify Penny Wise** (learners/users, completion/sync success) and Captura's 20 users honestly ("20 weekly users" > hiding it). Add numbers to the 50+ PRs claim and link the PR list/GitHub profile.
6. **Wire in missing JD keywords with proof, not adjectives:** one bullet each tied to a link — Figma→components, keyboard/focus/reduced-motion, typed data contracts. React Native: either do a 1-weekend RN mini-feature (see §6 stretch) or omit — never claim it unearned; it's only a bonus.
7. **Reframe "Use Claude Code daily"** → "AI-assisted workflow, verified by tests/CI" or cut it for this application. Half your readers see leverage, half see dependency; the tests already prove the point.
8. **Header hygiene:** the header links render as small underlined text ("Portfolio" unlabelled). Use full visible URLs or labelled links (GitHub · LinkedIn · Portfolio · Dev.to), confirm every link is clickable in the exported PDF, and export via Google Docs → PDF yourself to check pagination/fonts before sending (you already have a PDF habit — keep it).

---

## 6. The plan — Fix Pack prototype, then apply (with the audit as your appendix)

### Step 0 — Apply this week, imperfectly
Submit via **Get in touch → General application**: CV upload, LinkedIn/GitHub field = GitHub, Years = your honest number, and "Why this role?" carrying: (a) portfolio + Tributary demo links, (b) the CWV-on-Slow-4G evidence, (c) one polite line — "Note: the Frontend-role Apply button didn't open for me, hence the general form — I liked the product enough to check." That line is credibility, not complaint.

### Step 1 — Fix Pack MVP (2–3 days, own repo, Next.js + Tailwind to mirror their stack)
Clone the *patterns*, not their private code: a public marketing-page subset (home/pricing/careers/calculators) with:
- **Ticket A (§3.1):** role-routing bug — reproduce (Frontend ✗ / Backend ✓ / Sales ✓), fix the slug/handler mismatch, regression test per role.
- **Ticket B (§3.4+5):** single `suites.ts` source of truth (name, modules, monthly/yearly price, CTA kind) consumed by pricing, nav dropdown, compare headers and home teasers; bundle price computed/validated against parts in a test; toggle active-state/contrast fix with proper `aria-pressed`/radiogroup semantics.
- **Ticket C (§3.3+6+7):** route registry so footer/compare/help links can't drift; `/security` page (reuse their §2 trust content, reconciled claims); fix `bamboohr-lite→bamboohr`, remove-or-build `payspace`; point status/KB links at live pages or remove.
- **Ticket D (§3.14):** shared `parseMoney/parseRate` with inline errors (negative, %, abc, overflow) wired into VAT + PAYE clones, with unit tests for every case in §3.14 and the worked PAYE example as a golden test.
Each ticket: repro steps → fix → test → before/after screenshot. README tells the story in their language (CWV, a11y, data contracts).

### Step 2 — Performance proof (half a day, high value)
Lighthouse (Slow 4G) on your clone before/after splitting/purging CSS per route; screenshot the 2.09MB→target delta. This directly answers their "patchy networks" line with your Tributary numbers beside it.

### Step 3 — Stretch feature (only after MVP is submitted)
WHT calculator in VAT/PAYE pattern: rates table, worked example, disclaimer, shared parser from Ticket D, unit tests. Plus a `/tools` card. Optional weekend RN variant if you want the bonus ticked honestly.

### Step 4 — Application packet v2 (send as follow-up or attach at submit)
1-page PDF: "Hi, I'm applying for Frontend Engineer. I tested Kuvra in the browser; here's a working fix-pack for the issues that would affect applicants/customers, with tests." + repo/demo links + 2-minute walkthrough video. Tone: ship-it-with-you, not audit-threat. Lead with what you'd fix in week 1 on their real repo (Apply routing, pricing source-of-truth, CSS split) and the audit (§3) as appendix evidence.

### Risks / honesty notes
- The Frontend-Apply and Watch-demo findings are **[verified]**; if they fix them before you submit, Ticket A becomes "already fixed — here's my regression test," which still works.
- Don't create a Kuvra account, submit a fake application, or message support as part of this — the packet's credibility depends on clean hands.
- You cannot PR into their private repo uninvited; the deliverable is a public demo + patches they can adopt. Frame it that way.

---

## 7. Suggested files to create in build mode

- Move this file → `/home/ekomjah/Desktop/repos/kuvra-frontend-application-audit.md`
- New project: `/home/ekomjah/Desktop/repos/kuvra-frontend-fixpack/` (Next.js clone subset + tests + Lighthouse reports)
- Application draft: the "Why this role?" text (Step 0), ~150 words, drafted from §4's ✅ rows.

Switch to build mode and say "move the audit to repos and start Ticket A" (or whichever ticket you want first).
