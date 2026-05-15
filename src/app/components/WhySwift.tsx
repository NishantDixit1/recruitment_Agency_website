type Feature = {
  title: string;
  body: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
};

const features: Feature[] = [
  {
    title: "Hires in hours",
    body: "Our kinetic matching engine bypasses the traditional multi-week recruitment cycle, delivering candidates while your lead is still hot.",
    iconBg: "bg-teal-accent/15",
    iconColor: "text-teal-accent-dark",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    title: "Pre-vetted talent",
    body: "Every member of our community undergoes rigorous skill assessments and cultural alignment checks before you ever see their profile.",
    iconBg: "bg-blue-100",
    iconColor: "text-navy-800",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <circle cx="12" cy="12" r="10" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    title: "Built on Community",
    body: "We don't just find names; we nurture a living ecosystem of top-tier talent who are ready for their next high-impact role.",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-accent",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export default function WhySwift() {
  return (
    <section id="community" className="w-full bg-page scroll-mt-24">
      <div className="mx-auto grid max-w-[1800px] gap-12 px-6 sm:px-10 lg:px-16 py-20 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        {/* Left collage */}
        <div className="grid grid-cols-2 gap-4">
          {/* Stadium image */}
          <div className="relative aspect-square overflow-hidden rounded-xl bg-navy-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1508997449629-303059a039c0?auto=format&fit=crop&w=600&q=80&sat=-100"
              alt="Community"
              className="h-full w-full object-cover opacity-80 grayscale"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                Sean Delfino Community
              </span>
            </div>
          </div>

          {/* 50k+ stat */}
          <div className="flex aspect-square flex-col justify-end rounded-xl bg-navy-900 p-5 text-white">
            <div className="text-3xl font-extrabold leading-none">50k+</div>
            <div className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-white/70">
              Vetted Community Members
            </div>
          </div>

          {/* 2.4h stat */}
          <div className="flex aspect-square flex-col justify-end rounded-xl bg-teal-accent p-5 text-navy-900">
            <div className="text-3xl font-extrabold leading-none">2.4h</div>
            <div className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-navy-900/80">
              Average Time to Match
            </div>
          </div>

          {/* Laptop image */}
          <div className="relative aspect-square overflow-hidden rounded-xl bg-navy-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
              alt="Analytics"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Right copy */}
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Why Teams Move
            <br />
            <span className="text-orange-accent">Faster</span> with Us
          </h2>

          <ul className="mt-10 space-y-7">
            {features.map((f) => (
              <li key={f.title} className="flex gap-4">
                <span
                  className={`mt-1 flex h-8 w-8 flex-none items-center justify-center rounded-md ${f.iconBg} ${f.iconColor}`}
                >
                  {f.icon}
                </span>
                <div>
                  <h3 className="text-base font-bold text-navy-900">
                    {f.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {f.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
