const columns = [
  {
    title: "Solutions",
    links: ["Call Centers", "Telesales", "Admin & Ops"],
  },
  {
    title: "Company",
    links: ["Process", "About", "Contact"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service"],
  },
];

export default function Footer() {
  return (
    <footer id="about" className="w-full bg-navy-50 scroll-mt-24">
      <div className="mx-auto grid max-w-[1800px] gap-10 px-6 sm:px-10 lg:px-16 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.jpeg"
              alt="Recruitment Community logo"
              className="h-10 w-10 rounded-full object-cover ring-1 ring-black/10"
            />
            <span className="text-base font-bold text-navy-900">
              Recruitment Community
            </span>
          </div>
          <p className="mt-3 max-w-[16rem] text-xs leading-relaxed text-muted">
            © 2024 Recruitment Community. Moving at the speed of kinetic
            authority.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <div className="text-xs font-bold uppercase tracking-[0.15em] text-navy-900">
              {col.title}
            </div>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted underline underline-offset-4 hover:text-navy-900"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
