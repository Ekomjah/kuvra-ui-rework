import CareersBoard from "@/components/CareersBoard";

export default function CareersPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
        Careers at Kuvra · 3 open roles
      </p>
      <h1 className="mt-2 text-4xl font-bold text-gray-900 sm:text-5xl">
        Come build it with us.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-600">
        We are a small team in Lagos building the software Nigerian businesses run on
        every day. The work is close to the customer, the ownership is wide, and what
        you ship this week is in someone&rsquo;s shop the next.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["Customer first", "We solve real African SMB problems — not chase shiny features."],
          ["Move fast", "Ship daily, learn weekly, iterate monthly."],
          ["Built for Africa", "Naira-first, WhatsApp-first, network-resilient by default."],
        ].map(([title, body]) => (
          <div key={title} className="rounded-2xl bg-teal-50 p-5">
            <h2 className="font-bold text-gray-900">{title}</h2>
            <p className="mt-1 text-sm text-gray-700">{body}</p>
          </div>
        ))}
      </div>
      <h2 className="mt-12 text-3xl font-bold text-gray-900">Join the team</h2>
      <p className="mt-2 text-gray-600">
        3 positions open right now. Don&rsquo;t see your role? We&rsquo;re always happy
        to hear from exceptional people.
      </p>
      <div className="mt-6">
        <CareersBoard />
      </div>
    </div>
  );
}
