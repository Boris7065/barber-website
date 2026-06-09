"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-dark/95 backdrop-blur-md border-b border-white/5 py-3 shadow-lg shadow-black/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center shadow-lg shadow-gold/20">
            <span className="font-display font-bold text-dark text-xl">R</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-2xl font-bold tracking-wide text-white">
              Ricciya
            </div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold">
              Premium Barber
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                  active ? "text-gold" : "text-white/80 hover:text-gold"
                }`}
              >
                {l.label}
                <span
                  className={`absolute left-1/2 -translate-x-1/2 bottom-1 h-[2px] bg-gold transition-all duration-300 ${
                    active ? "w-6" : "w-0 group-hover:w-6"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/book"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-dark font-semibold text-sm tracking-wide hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-0.5 transition-all duration-300"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            Book Now
          </Link>
          <button
            aria-label="Toggle menu"
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-md border border-white/10 text-white"
            onClick={() => setOpen((v) => !v)}
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-gold transition ${open ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 w-6 bg-white transition ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-6 bg-white transition ${open ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height] duration-500 ${
          open ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="px-4 pt-4 pb-6 bg-dark-2/95 backdrop-blur-md border-t border-white/5">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-4 py-3 rounded-lg text-sm font-medium tracking-wide transition ${
                  pathname === l.href
                    ? "bg-gold/10 text-gold"
                    : "text-white/80 hover:bg-white/5 hover:text-gold"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/book"
              className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gold-gradient text-dark font-semibold text-sm tracking-wide"
            >
              Book Appointment
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
