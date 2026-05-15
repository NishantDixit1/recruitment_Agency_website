export default function Hero() {
  return (
    <section className="w-full bg-page">
      <div className="mx-auto grid max-w-[1800px] gap-12 px-6 sm:px-10 lg:px-16 py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* Left: copy */}
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-accent">
            <span aria-hidden>+</span>
            <span>The Kinetic Pulse</span>
          </div>

          <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] tracking-tight text-navy-900 sm:text-6xl">
            Community-Driven
            <br />
            Recruitment Where
            <br />
            <span className="text-teal-accent-dark">Talent Moves Fast</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            We connect startups and growing teams with exceptional candidates—
            quickly and efficiently. Specializing in call center, telesales,
            admin, and operations roles, we deliver hires in hours, not weeks.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#hire"
              className="rounded-md bg-navy-900 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-navy-800 transition-colors"
            >
              Hire Talent
            </a>
            <a
              href="#join"
              className="rounded-md bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-navy-900 ring-1 ring-navy-100 hover:bg-navy-50 transition-colors"
            >
              Join Community
            </a>
          </div>
        </div>

        {/* Right: portrait */}
        <div className="relative mx-auto w-full max-w-xl rounded-xl bg-white p-3 shadow-sm">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-navy-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80&sat=-100"
              alt="Recruitment professional"
              className="h-full w-full object-cover grayscale"
            />

            {/* 12 Minutes badge */}
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-md bg-navy-900/90 px-3 py-2 backdrop-blur">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-teal-accent">
                <svg
                  className="h-4 w-4 text-navy-900"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-white">
                12 Minutes
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
