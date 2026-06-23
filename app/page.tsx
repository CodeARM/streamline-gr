import Link from "next/link";

const struggles = [
  {
    icon: "⏱",
    title: "You can't take a day off",
    desc: "Everything grinds to a halt when you're not there. The business runs on you, not on a system.",
  },
  {
    icon: "🔁",
    title: "You're answering the same questions",
    desc: "Employees, customers, vendors — everyone needs you for things that should already have a clear answer.",
  },
  {
    icon: "👥",
    title: "Hiring is a headache",
    desc: "Training takes forever because nothing is written down. Every new person learns by watching, not from a process.",
  },
  {
    icon: "📊",
    title: "Busy, but not moving forward",
    desc: "The days are full but the business isn't growing. You can feel the ceiling — just not how to break through it.",
  },
];

const steps = [
  {
    n: "1",
    title: "We find where the friction is",
    desc: "A candid conversation about how your business actually runs day-to-day, not just how you planned it to.",
  },
  {
    n: "2",
    title: "We map your current process",
    desc: "I document your workflows, identify bottlenecks, and find the places where time and energy leak out.",
  },
  {
    n: "3",
    title: "We build something that sticks",
    desc: "Simple, written systems tailored to your team — not corporate playbooks. Practical tools your people will actually use.",
  },
  {
    n: "4",
    title: "You get your time back",
    desc: "With the right systems in place, you move from operator to owner — making decisions instead of putting out fires.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-16">
        <p className="text-[11px] font-medium tracking-[1.2px] uppercase text-amber-brand mb-6">
          Business process optimization · Grand Rapids, MI
        </p>

        <div className="mb-4 space-y-1">
          {[
            "Staying late to redo the same reports",
            "Onboarding every employee from scratch",
            "Not knowing why a good week still felt chaotic",
          ].map((line) => (
            <p
              key={line}
              className="font-fraunces text-3xl font-semibold text-navy/40 line-through decoration-amber-brand decoration-2 leading-snug"
            >
              {line}
            </p>
          ))}
        </div>

        <h1 className="font-fraunces text-4xl font-semibold text-navy leading-snug mb-5">
          Your business runs.<br />Let's make it hum.
        </h1>

        <p className="text-base text-navy/60 leading-relaxed max-w-xl mb-8">
          You built something real. I help you stop being the bottleneck in it —
          so your time goes to growth, not firefighting.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link href="/quiz" className="btn-primary">
            Take the free intake quiz
          </Link>
          <Link href="/contact" className="btn-ghost">
            Reach out directly
          </Link>
        </div>
      </section>

      <hr className="border-navy/10 mx-6" />

      {/* Struggles */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <p className="section-label">Sound familiar?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {struggles.map((s) => (
            <div key={s.title} className="bg-navy/5 rounded-xl p-5">
              <div className="text-2xl mb-3">{s.icon}</div>
              <h3 className="font-medium text-navy text-sm mb-1.5">{s.title}</h3>
              <p className="text-sm text-navy/55 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-navy/10 mx-6" />

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="font-fraunces text-2xl font-semibold text-navy mb-2">
          What working together looks like
        </h2>
        <p className="text-sm text-navy/55 leading-relaxed mb-10">
          Every business is different. My process adapts to yours — here's the general shape of how I work.
        </p>

        <div className="divide-y divide-navy/10">
          {steps.map((step) => (
            <div key={step.n} className="flex gap-5 py-5">
              <span className="font-fraunces text-2xl font-semibold text-amber-brand min-w-[28px] pt-0.5">
                {step.n}
              </span>
              <div>
                <h3 className="font-medium text-sm text-navy mb-1">{step.title}</h3>
                <p className="text-sm text-navy/55 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial bar */}
      <div className="bg-navy">
        <div className="max-w-3xl mx-auto px-6 py-12">
          <blockquote className="font-fraunces text-xl font-normal italic text-cream leading-relaxed mb-4">
            "I used to dread Mondays. Now I actually look forward to seeing what
            the team got done without me."
          </blockquote>
          <p className="text-sm text-cream/50">
            — Sarah K., owner, West Michigan bakery
            <span className="mx-2 opacity-40">·</span>
            <span className="opacity-40 italic">Replace with a real client quote</span>
          </p>
        </div>
      </div>

      {/* Bottom CTA */}
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h2 className="font-fraunces text-2xl font-semibold text-navy mb-3">
          Not sure where to start?
        </h2>
        <p className="text-sm text-navy/55 leading-relaxed mb-7 max-w-md mx-auto">
          The intake quiz takes five minutes and gives you concrete things you
          can do this week — no commitment required.
        </p>
        <Link href="/quiz" className="btn-primary">
          Take the free intake quiz
        </Link>
      </section>
    </>
  );
}
