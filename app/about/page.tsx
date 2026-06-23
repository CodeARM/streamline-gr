import Link from "next/link";

const creds = [
  { label: "Based in", value: "Grand Rapids, MI" },
  { label: "Specialization", value: "Process & operations" },
  { label: "Clients served", value: "Small businesses, 1–50 staff" },
  { label: "Approach", value: "Practical, not theoretical" },
];

export default function About() {
  return (
    <>
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-16">
        <p className="text-[11px] font-medium tracking-[1.2px] uppercase text-amber-brand mb-5">
          About
        </p>

        <h1 className="font-fraunces text-3xl font-semibold text-navy leading-snug mb-8 max-w-xl">
          I've seen what happens when small businesses run on instinct alone.
        </h1>

        <div className="space-y-5 text-sm text-navy/60 leading-relaxed max-w-2xl">
          <p>
            My name is <strong className="text-navy font-medium">[Your Name]</strong>.
            For <strong className="text-navy font-medium">[X] years</strong>, I've worked
            inside small and mid-sized businesses across West Michigan — watching talented
            owners get buried under the day-to-day when they should be growing their company.
          </p>
          <p>
            I'm not a management consultant who hands you a 60-page report and disappears.
            I'm a process builder. I come in, learn how your business actually works, and
            help you build the systems that let it run without you in the middle of everything.
          </p>
          <p>
            My background is in{" "}
            <strong className="text-navy font-medium">[operations / logistics / management]</strong>.
            Before starting my own practice, I spent{" "}
            <strong className="text-navy font-medium">[X] years</strong> at{" "}
            <strong className="text-navy font-medium">[Company or role]</strong>, where I{" "}
            <strong className="text-navy font-medium">[key accomplishment]</strong>.
            That experience taught me that the difference between a business that scales and
            one that stalls usually isn't the product or the people — it's the process underneath.
          </p>
          <p>
            I work primarily with small businesses in the Grand Rapids area, which means I'm
            local, available, and invested in the same community you're serving. Every
            engagement is different, but the goal is always the same: a business that runs
            the way you always imagined it would.
          </p>
        </div>

        {/* Credential cards */}
        <div className="grid grid-cols-2 gap-3 mt-12">
          {creds.map((c) => (
            <div key={c.label} className="bg-navy/5 rounded-xl p-4">
              <p className="text-[11px] uppercase tracking-[1px] text-navy/40 mb-1">
                {c.label}
              </p>
              <p className="text-sm font-medium text-navy">{c.value}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-navy/10 mx-6" />

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="font-fraunces text-2xl font-semibold text-navy mb-3">
          Ready to see if we're a fit?
        </h2>
        <p className="text-sm text-navy/55 leading-relaxed mb-7 max-w-md">
          Start with the free intake quiz to identify your biggest friction points,
          or reach out directly to start a conversation.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/quiz" className="btn-primary">Take the intake quiz</Link>
          <Link href="/contact" className="btn-ghost">Get in touch</Link>
        </div>
      </section>
    </>
  );
}
