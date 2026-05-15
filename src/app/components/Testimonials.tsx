type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  accent: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "We needed to scale our call center from 20 to 80 agents in six weeks. Recruitment Community delivered pre-vetted candidates within 48 hours and we hit our target ahead of schedule.",
    name: "Priya Sharma",
    role: "Head of Operations",
    company: "Lumen Health",
    initials: "PS",
    accent: "bg-teal-accent text-navy-900",
  },
  {
    quote:
      "The quality of telesales talent is unmatched. Every candidate comes with skill assessments and cultural fit notes — it cut our screening time by 80%.",
    name: "Marcus Reid",
    role: "VP of Sales",
    company: "Northwind SaaS",
    initials: "MR",
    accent: "bg-orange-accent text-white",
  },
  {
    quote:
      "I've worked with five recruitment agencies in the last decade. None have matched the speed, professionalism, and community-first approach this team brings.",
    name: "Elena Costa",
    role: "Chief People Officer",
    company: "Drift Logistics",
    initials: "EC",
    accent: "bg-navy-900 text-teal-accent",
  },
];

const StarIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4 text-orange-accent"
    aria-hidden
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const QuoteIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-8 w-8 text-teal-accent/30"
    aria-hidden
  >
    <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6.83v-6.83H5.17A2 2 0 0 1 7.17 9V6zm10 0A5.17 5.17 0 0 0 12 11.17V18h6.83v-6.83h-3.66A2 2 0 0 1 17.17 9V6z" />
  </svg>
);

export default function Testimonials() {
  return (
    <section id="voices" className="w-full bg-page scroll-mt-24">
      <div className="mx-auto max-w-[1800px] px-6 sm:px-10 lg:px-16 py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-accent">
            <span aria-hidden>+</span>
            <span>Community Voices</span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Trusted by teams
            <br />
            that <span className="text-teal-accent-dark">move fast</span>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Hiring leaders from startups to global enterprises rely on our
            community to scale their teams without compromising quality.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>{StarIcon}</span>
                  ))}
                </div>
                {QuoteIcon}
              </div>

              <blockquote className="mt-6 flex-1 text-base leading-relaxed text-ink">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-8 flex items-center gap-4 border-t border-black/5 pt-6">
                <span
                  className={`flex h-12 w-12 flex-none items-center justify-center rounded-full text-sm font-bold ${t.accent}`}
                >
                  {t.initials}
                </span>
                <div>
                  <div className="text-sm font-bold text-navy-900">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted">
                    {t.role} · {t.company}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
