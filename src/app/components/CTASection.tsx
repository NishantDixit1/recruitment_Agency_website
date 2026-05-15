export default function CTASection() {
  return (
    <section id="cta" className="w-full bg-page scroll-mt-24">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <div className="rounded-2xl bg-white px-8 py-14 text-center shadow-sm">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Ready to scale?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted">
            Stop waiting for the right candidate to find you. Join the community
            and start hiring at the speed of kinetic authority.
          </p>
          <a
            href="#expert"
            className="mt-8 inline-block rounded-md bg-navy-900 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-navy-800 transition-colors"
          >
            Speak to an Expert
          </a>
        </div>
      </div>
    </section>
  );
}
