import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

type Service = { name: string; price: string; desc: string; popular?: boolean };
const categories: { title: string; services: Service[] }[] = [
  {
    title: "Haircuts",
    services: [
      { name: "Classic Haircut", price: "$35", desc: "Consultation, precision cut, and styling finish." },
      { name: "Skin Fade", price: "$45", desc: "Razor-sharp fade with meticulous line work." },
      { name: "Buzz Cut", price: "$25", desc: "Clean, uniform cut with professional finish." },
      { name: "Scissor Cut", price: "$40", desc: "Textured, natural-looking scissor-only haircut." },
    ],
  },
  {
    title: "Beard Services",
    services: [
      { name: "Beard Trim", price: "$25", desc: "Shape, define, and condition your beard." },
      { name: "Beard Shaping", price: "$30", desc: "Precision beard shaping with straight razor lines." },
      { name: "Hot Towel Beard Service", price: "$40", desc: "Luxury hot towel treatment with straight razor." },
    ],
  },
  {
    title: "Packages",
    services: [
      { name: "Haircut + Beard", price: "$55", desc: "Signature combo — our most booked service.", popular: true },
      { name: "Premium Grooming Package", price: "$85", desc: "Haircut, beard, hot towel, and facial.", popular: true },
      { name: "VIP Package", price: "$150", desc: "Full 90-minute experience with complimentary drink.", popular: true },
    ],
  },
  {
    title: "Kids Services",
    services: [
      { name: "Kids Haircut", price: "$20", desc: "Gentle, fun haircut for children under 12." },
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=2000&h=900&fit=crop" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/80 to-dark" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-6">
              <span className="w-8 h-px bg-gold" /> Menu & Pricing <span className="w-8 h-px bg-gold" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-5xl sm:text-7xl font-bold text-white leading-tight mb-6">
              Our Services & <span className="text-gradient-gold">Pricing</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg sm:text-2xl text-white/70 max-w-3xl mx-auto">Transparent pricing. Premium results. Choose your signature experience.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {categories.map((cat, ci) => (
            <div key={cat.title}>
              <Reveal>
                <div className="flex items-center gap-4 mb-10">
                  <span className="text-gold font-display text-3xl font-bold">0{ci + 1}</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">{cat.title}</h2>
                  <span className="flex-1 h-px bg-gradient-to-r from-gold/40 to-transparent" />
                </div>
              </Reveal>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.services.map((s, i) => (
                  <Reveal key={s.name} delay={i * 80}>
                    <div className="group relative h-full p-8 rounded-2xl bg-dark-2 border border-white/5 hover:border-gold/40 transition hover-lift overflow-hidden">
                      {s.popular && (
                        <div className="absolute top-5 right-5 px-3 py-1 rounded-full bg-gold text-dark text-[10px] font-bold uppercase tracking-widest">
                          Popular
                        </div>
                      )}
                      <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-gold/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition" />
                      <div className="relative">
                        <h3 className="font-display text-2xl font-bold text-white mb-3">{s.name}</h3>
                        <div className="w-12 h-px bg-gold mb-5" />
                        <p className="text-white/60 text-sm leading-relaxed mb-8 min-h-[60px]">{s.desc}</p>
                        <div className="flex items-end justify-between">
                          <div>
                            <div className="font-display text-4xl font-bold text-gradient-gold">{s.price}</div>
                            <div className="text-xs uppercase tracking-widest text-white/40 mt-1">per visit</div>
                          </div>
                          <Link
                            href="/book"
                            className="px-5 py-2.5 rounded-full border border-gold/40 text-gold text-sm font-semibold hover:bg-gold hover:text-dark transition"
                          >
                            Book Now
                          </Link>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-dark-2 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
              Ready for your <span className="text-gradient-gold">Ricciya</span> experience?
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-white/70 text-lg mb-10">Book your appointment today. Walk out feeling like a new man.</p>
          </Reveal>
          <Reveal delay={200}>
            <Link
              href="/book"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gold-gradient text-dark font-bold text-lg hover:shadow-2xl hover:shadow-gold/40 hover:-translate-y-1 transition-all"
            >
              Book Your Appointment
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
