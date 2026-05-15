type Card = {
  title: string;
  body: string;
  cta: string;
  icon: React.ReactNode;
  highlight?: boolean;
};

const HeadphonesIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5z" />
    <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5z" />
  </svg>
);

const ChartIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

const OrgIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <rect x="9" y="2" width="6" height="6" rx="1" />
    <rect x="2" y="16" width="6" height="6" rx="1" />
    <rect x="16" y="16" width="6" height="6" rx="1" />
    <path d="M12 8v4M5 16v-2h14v2" />
  </svg>
);

const cards: Card[] = [
  {
    title: "Call Centers",
    body: "Scale your support teams with pre-vetted customer experience champions ready to start immediately.",
    cta: "Explore Talent",
    icon: HeadphonesIcon,
  },
  {
    title: "Telesales",
    body: "High-velocity sales professionals who understand the kinetic energy of closing deals.",
    cta: "Scale Revenue",
    icon: ChartIcon,
    highlight: true,
  },
  {
    title: "Admin & Ops",
    body: "The backbone of your business, delivered with speed and precision.",
    cta: "Find Experts",
    icon: OrgIcon,
  },
];

export default function SpecializedFocus() {
  return (
    <section id="industries" className="w-full bg-page scroll-mt-24">
      <div className="mx-auto max-w-[1800px] px-6 sm:px-10 lg:px-16 py-20">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
          Specialized Focus
        </h2>
        <p className="mt-3 text-base text-muted">
          Deep expertise in the engines of organizational growth.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className={`group rounded-xl p-7 transition-shadow ${
                card.highlight
                  ? "bg-navy-900 text-white shadow-lg"
                  : "bg-white text-ink shadow-sm hover:shadow-md"
              }`}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-lg ${
                  card.highlight
                    ? "bg-navy-800 text-teal-accent"
                    : "bg-page text-teal-accent-dark"
                }`}
              >
                {card.icon}
              </div>

              <h3
                className={`mt-6 text-xl font-bold ${
                  card.highlight ? "text-white" : "text-navy-900"
                }`}
              >
                {card.title}
              </h3>

              <p
                className={`mt-3 text-sm leading-relaxed ${
                  card.highlight ? "text-white/70" : "text-muted"
                }`}
              >
                {card.body}
              </p>

              <a
                href="#"
                className={`mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                  card.highlight ? "text-teal-accent" : "text-navy-900"
                }`}
              >
                {card.cta}
                <span aria-hidden>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
