/**
 * Ticket A — role catalogue for the careers application modal.
 *
 * Audit finding (§3.1): on the live site the Frontend Engineer "Apply"
 * button opened nothing (verified twice), while Backend, Sales and
 * General application buttons worked. The likely class of bug is a
 * role-id/title mismatch between the card that renders the button and
 * the modal lookup.
 *
 * Fix pattern used here: cards and modal read from this ONE array.
 * A card cannot reference a role the modal doesn't know, because the
 * button's handler receives the role object/id from this list.
 * __tests__/roles.test.tsx clicks every role's Apply (including
 * Frontend) and asserts the dialog title — the regression test for
 * the live bug.
 */

export interface Role {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  level: string;
  summary: string;
  responsibilities: string[];
  lookingFor: string[];
}

export const GENERAL_ROLE_ID = "general";

export const ROLES: Role[] = [
  {
    id: "backend-engineer",
    title: "Backend Engineer",
    department: "Engineering",
    location: "Lagos / Remote (Africa)",
    type: "Full-time",
    level: "Mid to Senior",
    summary:
      "Build the engine that powers Kuvra — Node.js + Sequelize API, data models for new Suites, features thousands of African businesses depend on.",
    responsibilities: [
      "Design, build, and ship REST APIs in Node.js + Express + Sequelize",
      "Model new domains (Solutions, Subscriptions, Banking, Payroll)",
      "Integrate with payment gateways (Flutterwave) and open banking (Mono/Okra)",
      "Write tests, monitor production, fix bugs quickly",
      "Pair with frontend/mobile engineers and product on tradeoffs",
    ],
    lookingFor: [
      "3+ years building production backends in Node.js / TypeScript",
      "Comfortable with PostgreSQL, schema design, and SQL performance",
      "Have shipped at least one payment / fintech integration",
      "Care about API ergonomics, error handling, and observability",
    ],
  },
  {
    id: "frontend-engineer",
    title: "Frontend Engineer",
    department: "Engineering",
    location: "Lagos / Remote (Africa)",
    type: "Full-time",
    level: "Mid to Senior",
    summary:
      "Own how Kuvra looks and feels — Next.js + Tailwind across the marketing site and the in-app dashboard, pixel-perfect on every device.",
    responsibilities: [
      "Build & maintain Next.js apps (marketing site + dashboard)",
      "Translate Figma designs to responsive, accessible React components",
      "Optimize for Core Web Vitals — Kuvra runs on patchy networks",
      "Help shape our design system & component library",
      "Pair with backend engineers on data contracts",
    ],
    lookingFor: [
      "3+ years of production React / Next.js experience",
      "Strong TypeScript fundamentals; comfortable with App Router",
      "Eye for visual detail + obsessive about UX micro-interactions",
      "Tailwind CSS power user (or willing to be one)",
      "Bonus: React Native experience for cross-platform work",
    ],
  },
  {
    id: "sales-account-executive",
    title: "Sales / Account Executive",
    department: "Go-to-Market",
    location: "Lagos (Hybrid)",
    type: "Full-time",
    level: "Mid to Senior",
    summary:
      "Be the human face of Kuvra to Nigerian SMBs — discovery calls, demos, and closing subscriptions.",
    responsibilities: [
      "Own a pipeline of inbound and outbound SMB & mid-market leads",
      "Run product demos that highlight the right Suite for each prospect",
      "Close subscriptions, manage CRM hygiene, hit revenue targets",
      "Feed insights from sales calls back to product & marketing",
    ],
    lookingFor: [
      "3+ years of SaaS or B2B sales in Africa (fintech a plus)",
      "Strong consultative selling — you ask before you pitch",
      "Comfortable with quota-carrying roles",
      "Excellent written and spoken English; local language a plus",
    ],
  },
];

export function getRoleTitle(id: string): string {
  if (id === GENERAL_ROLE_ID) return "General application";
  const role = ROLES.find((r) => r.id === id);
  // No silent undefined (the live bug): unknown ids are loud in dev/tests.
  if (!role) throw new Error(`Unknown role id: ${id}`);
  return role.title;
}
