import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-dark-2 border-t border-white/5 pt-20 pb-8 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-11 h-11 rounded-full bg-gold-gradient flex items-center justify-center">
                <span className="font-display font-bold text-dark text-xl">R</span>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">Ricciya</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-gold">Premium Barber</div>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Precision cuts and timeless style. Experience premium grooming services tailored to your look at
              Ricciya.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { label: "Instagram", path: "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10zm6-.5a1 1 0 100 2 1 1 0 000-2z" },
                { label: "Facebook", path: "M13 22v-8h3l1-4h-4V7.5c0-1.2.5-2 2-2h2V2h-3c-3 0-5 1.8-5 5v3H6v4h3v8h4z" },
                { label: "TikTok", path: "M19 8.5a6.5 6.5 0 01-5-2.3V15a5 5 0 11-5-5v3a2 2 0 102 2V2h3a4 4 0 004 3.5v3z" },
                { label: "WhatsApp", path: "M20 3.5A11 11 0 003.2 17l-1 4 4.3-1.1A11 11 0 1020 3.5zm-6.4 14.2c-.3.1-1.8.9-2.3 1-.4.1-.8.1-1.1 0-.3-.1-1.4-.5-2.6-1.6-1.2-1-2-2.3-2.2-2.7-.3-.4-.3-.7-.1-1 .1-.3.3-.4.5-.6l.6-.5c.2-.1.3-.3.4-.5.1-.2 0-.4 0-.6l-1-2.3c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1 3 1.2 3.2c.2.2 2.3 3.6 5.7 5 2.5 1 3 .8 3.6.7.6-.1 1.8-.7 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.6-.3z" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:bg-gold hover:text-dark hover:border-gold transition"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-5">Explore</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Gallery", href: "/gallery" },
                { label: "Testimonials", href: "/testimonials" },
                { label: "Pricing", href: "/pricing" },
                { label: "Contact", href: "/contact" },
                { label: "Book Appointment", href: "/book" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/60 hover:text-gold transition inline-flex items-center gap-2">
                    <span className="w-1 h-1 bg-gold rounded-full" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-5">Contact</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex gap-3">
                <span className="w-9 h-9 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>123 Premium Avenue<br />Downtown, NY 10001</span>
              </li>
              <li className="flex gap-3">
                <span className="w-9 h-9 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.7a16 16 0 006.3 6.3l1.3-1.3a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z" />
                  </svg>
                </span>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex gap-3">
                <span className="w-9 h-9 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <path d="M22 6l-10 7L2 6" />
                  </svg>
                </span>
                <span>hello@ricciya.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-5">Opening Hours</h4>
            <ul className="space-y-3 text-sm text-white/70">
              {[
                ["Monday – Friday", "9:00 AM – 8:00 PM"],
                ["Saturday", "9:00 AM – 7:00 PM"],
                ["Sunday", "10:00 AM – 5:00 PM"],
              ].map(([d, h]) => (
                <li key={d} className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-white/80">{d}</span>
                  <span className="text-gold font-medium">{h}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/book"
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gold-gradient text-dark font-semibold text-sm hover:shadow-xl hover:shadow-gold/30 transition"
            >
              Book Appointment
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Ricciya. All rights reserved. Crafted with precision.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gold transition">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
