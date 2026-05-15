type QA = { q: string; a: string };

const faqs: QA[] = [
  {
    q: "How quickly can you fill a role?",
    a: "Most roles receive a curated shortlist within 2 to 4 hours of intake. Final hires are typically made within 24 to 72 hours, depending on interview availability on your side. For urgent surge hiring, we can mobilize pre-vetted talent the same day.",
  },
  {
    q: "What roles do you specialize in?",
    a: "We focus on call center agents, telesales and BDR talent, and admin & operations roles. Our community is built around the engines of organizational growth — high-velocity functions where speed and quality both matter.",
  },
  {
    q: "How are candidates vetted before they reach me?",
    a: "Every community member completes a structured skill assessment, a recorded scenario interview, and a cultural alignment questionnaire. We also verify references and prior employment. You only ever see the top 5 to 10% of applicants.",
  },
  {
    q: "What happens if a hire doesn't work out?",
    a: "Every placement is backed by our 90-day performance guarantee. If a hire isn't the right fit within that window, we replace them at no additional cost — usually within 48 hours.",
  },
  {
    q: "Do you work with international and remote teams?",
    a: "Yes. Our community spans 40+ countries across North America, LATAM, EMEA, and APAC. We can match talent to your preferred time zones, language requirements, and remote-first or hybrid working models.",
  },
  {
    q: "How does pricing work?",
    a: "We offer transparent flat-fee pricing per placement, with volume discounts for teams hiring 5+ roles. There are no upfront retainers and no hidden charges — you only pay when a hire starts.",
  },
];

const PlusIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export default function FAQ() {
  return (
    <section id="faq" className="w-full bg-white scroll-mt-24">
      <div className="mx-auto grid max-w-[1800px] gap-12 px-6 sm:px-10 lg:px-16 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        {/* Left: heading */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-accent">
            <span aria-hidden>+</span>
            <span>Frequently Asked</span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Questions,
            <br />
            <span className="text-teal-accent-dark">answered.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Everything you need to know about working with the Recruitment
            Community. Still curious? Our team is one click away.
          </p>
          <a
            href="#cta"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-navy-900 hover:text-teal-accent-dark"
          >
            Talk to an expert
            <span aria-hidden>→</span>
          </a>
        </div>

        {/* Right: accordion */}
        <div className="divide-y divide-black/10 border-y border-black/10">
          {faqs.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="flex cursor-pointer items-center justify-between gap-6 list-none">
                <span className="text-base font-bold text-navy-900 sm:text-lg">
                  {item.q}
                </span>
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-page text-navy-900 transition-transform group-open:rotate-45 group-open:bg-teal-accent">
                  {PlusIcon}
                </span>
              </summary>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
