type Step = {
  number: string;
  title: string;
  body: string;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Tell us what you need",
    body: "Share your role requirements, team culture, and timeline. Our community managers tag the brief in minutes — not days.",
  },
  {
    number: "02",
    title: "We match from the community",
    body: "Our kinetic matching engine surfaces pre-vetted candidates from a 50,000+ talent pool, scored on skills and cultural fit.",
  },
  {
    number: "03",
    title: "Meet only the best",
    body: "Receive a curated shortlist within hours, complete with skill assessments, work samples, and reference notes.",
  },
  {
    number: "04",
    title: "Hire and scale",
    body: "Onboard with confidence. Every placement is backed by our 90-day performance guarantee and ongoing community support.",
  },
];

export default function Process() {
  return (
    <section id="process" className="w-full bg-white scroll-mt-24">
      <div className="mx-auto max-w-[1800px] px-6 sm:px-10 lg:px-16 py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-accent">
            <span aria-hidden>+</span>
            <span>How It Works</span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            From brief to hire,
            <br />
            in <span className="text-teal-accent-dark">four steps</span>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            We&apos;ve compressed the traditional six-week recruitment cycle
            into a process that moves at the speed your business actually
            needs.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <li
              key={step.number}
              className="relative rounded-xl bg-page p-7 ring-1 ring-black/5"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-extrabold text-teal-accent-dark">
                  {step.number}
                </span>
                {idx < steps.length - 1 && (
                  <span className="hidden lg:block text-navy-100" aria-hidden>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                )}
              </div>

              <h3 className="mt-5 text-base font-bold text-navy-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
