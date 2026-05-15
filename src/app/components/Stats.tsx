const stats = [
  {
    value: "70%",
    label: "Faster Placement",
    sub: "Compared to traditional agencies",
  },
  {
    value: "95%",
    label: "Retention Rate",
    sub: "After the first 12 months",
  },
  {
    value: "4.9/5",
    label: "Community Rating",
    sub: "Based on 12,000+ reviews",
  },
];

export default function Stats() {
  return (
    <section className="w-full bg-navy-900">
      <div className="mx-auto grid max-w-[1800px] gap-10 px-6 sm:px-10 lg:px-16 py-16 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-5xl font-extrabold text-teal-accent sm:text-6xl">
              {s.value}
            </div>
            <div className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-white">
              {s.label}
            </div>
            <div className="mt-1 text-xs text-white/60">{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
