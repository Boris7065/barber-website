import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

const features = [
  {
    icon: "M20.8 4.6a5.5 5.5 0 00-7.8 0L3 14.6V21h6.4l10-10a5.5 5.5 0 000-7.8zM14 7l3 3",
    title: "Expert Barbers",
    text: "Highly trained professionals dedicated to delivering precision and perfect results.",
  },
  {
    icon: "M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z",
    title: "Premium Grooming",
    text: "Top-quality professional-grade products and refined techniques for a luxury finish.",
  },
  {
    icon: "M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01",
    title: "Modern Environment",
    text: "A clean, stylish, and comfortable atmosphere designed for your relaxation and style.",
  },
  {
    icon: "M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 000-7.8z",
    title: "Client Satisfaction",
    text: "Committed to delivering exceptional, personalized experiences with every visit.",
  },
];

const services = [
  { name: "Classic Haircut", price: "$35", desc: "Tailored haircut with consultation and finish.", popular: false },
  { name: "Skin Fade", price: "$45", desc: "Precision razor fade with sharp, clean lines.", popular: true },
  { name: "Beard Trim", price: "$25", desc: "Shape, define, and condition your beard.", popular: false },
  { name: "Haircut & Beard Combo", price: "$55", desc: "Complete grooming experience. Best value.", popular: true },
  { name: "Kids Haircut", price: "$20", desc: "Gentle haircut for children under 12.", popular: false },
  { name: "Premium Grooming Package", price: "$85", desc: "Haircut, beard, hot towel, and facial.", popular: true },
];

const testimonials = [
  {
    name: "James Carter",
    role: "Regular Client",
    rating: 5,
    text: "Ricciya is on another level. The attention to detail, the atmosphere, and the skill of the barbers make every visit feel like a luxury experience.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
  {
    name: "Marcus Lee",
    role: "Professional",
    rating: 5,
    text: "I've been coming here for two years and I've never left disappointed. Their skin fades are the sharpest in the city. Highly recommended.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    name: "David Rodriguez",
    role: "First-time Visitor",
    rating: 5,
    text: "Walked in stressed, walked out feeling like a new man. The hot towel beard service is a game changer. This is my new barber shop.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=1000&fit=crop", label: "Precision Cut" },
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&h=800&fit=crop", label: "Beard Styling" },
  { src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&h=1000&fit=crop", label: "Classic Fade" },
  { src: "https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=800&h=800&fit=crop", label: "Shop Interior" },
  { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&h=1000&fit=crop", label: "Sharp Lines" },
  { src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=800&h=800&fit=crop", label: "At Work" },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1 text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-4 h-4 ${i < count ? "" : "text-white/20"}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=2000&h=1200&fit=crop"
            alt="Luxury barber shop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-dark/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
        </div>

        {/* Decorative pattern */}
        <div className="absolute top-32 right-10 lg:right-32 opacity-10 hidden md:block">
          <div className="w-72 h-72 border-2 border-gold rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 border border-gold rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-gold rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
          <div className="max-w-3xl">
            <div className="animate-fade-up inline-flex items-center gap-3 text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-6" style={{ animationDelay: "0.1s", opacity: 0 }}>
              <span className="w-8 h-px bg-gold" />
              Premium Men's Grooming Since 2014
              <span className="w-8 h-px bg-gold" />
            </div>
            <h1 className="animate-fade-up font-display text-5xl sm:text-6xl lg:text-8xl font-bold leading-[1.05] text-white mb-6" style={{ animationDelay: "0.3s", opacity: 0 }}>
              Precision Cuts.<br />
              <span className="text-gradient-gold">Timeless Style.</span>
            </h1>
            <p className="animate-fade-up text-lg sm:text-xl text-white/70 max-w-2xl mb-10 leading-relaxed" style={{ animationDelay: "0.5s", opacity: 0 }}>
              Experience premium grooming services tailored to your style at Ricciya. Where craftsmanship meets confidence.
            </p>
            <div className="animate-fade-up flex flex-wrap gap-4" style={{ animationDelay: "0.7s", opacity: 0 }}>
              <Link
                href="/book"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gold-gradient text-dark font-bold tracking-wide hover:shadow-2xl hover:shadow-gold/40 hover:-translate-y-1 transition-all duration-300"
              >
                Book Appointment
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-white/20 text-white font-semibold tracking-wide hover:border-gold hover:text-gold hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm"
              >
                View Services
              </Link>
            </div>

            {/* Stats */}
            <div className="animate-fade-up mt-20 grid grid-cols-3 gap-6 max-w-xl" style={{ animationDelay: "0.9s", opacity: 0 }}>
              {[
                ["5000+", "Happy Clients"],
                ["10+", "Years Experience"],
                ["4.9★", "Avg Rating"],
              ].map(([n, l]) => (
                <div key={l} className="border-l-2 border-gold pl-4">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-white">{n}</div>
                  <div className="text-xs uppercase tracking-widest text-white/50 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/40 text-xs uppercase tracking-[0.3em] flex flex-col items-center gap-2">
          <span>Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="relative py-24 lg:py-32 bg-dark-2 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            eyebrow="Why Ricciya"
            title="Crafted For The Modern Man"
            subtitle="Every detail is designed to deliver an unmatched grooming experience — from our master barbers to our premium products."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="group relative h-full p-8 rounded-2xl bg-dark border border-white/5 hover:border-gold/40 hover-lift">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition" />
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-dark transition">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d={f.icon} />
                      </svg>
                    </div>
                    <div className="text-gold text-sm font-bold mb-2">0{i + 1}</div>
                    <h3 className="font-display text-2xl font-bold text-white mb-3">{f.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{f.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="relative py-24 lg:py-32 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <Reveal>
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-40 h-40 border-2 border-gold rounded-2xl hidden md:block" />
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gold/10 rounded-2xl hidden md:block" />
                <div className="relative grid grid-cols-2 gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=700&h=900&fit=crop"
                    alt="Barber at work"
                    className="rounded-2xl w-full h-[280px] sm:h-[400px] object-cover shadow-2xl"
                  />
                  <div className="flex flex-col gap-4 pt-12">
                    <img
                      src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=700&h=500&fit=crop"
                      alt="Precision cut"
                      className="rounded-2xl w-full h-48 object-cover shadow-2xl"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=700&h=500&fit=crop"
                      alt="Classic tools"
                      className="rounded-2xl w-full h-48 object-cover shadow-2xl"
                    />
                  </div>
                </div>
                <div className="absolute bottom-8 left-8 bg-dark border border-gold/30 rounded-2xl p-6 shadow-2xl hidden sm:block">
                  <div className="font-display text-5xl font-bold text-gradient-gold">10+</div>
                  <div className="text-xs uppercase tracking-[0.25em] text-white/70 mt-1">Years of Mastery</div>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <div className="inline-flex items-center gap-3 text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-4">
                  <span className="w-8 h-px bg-gold" /> About Ricciya
                </div>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
                  More Than <span className="text-gradient-gold">A Haircut</span>
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-white/70 text-lg leading-relaxed mb-6">
                  At Ricciya, every appointment is an experience. We combine traditional barbering craftsmanship with
                  modern styling to help every client look and feel their best. From classic cuts to the latest trends,
                  our master barbers bring precision and passion to every chair.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <p className="text-white/60 leading-relaxed mb-8">
                  Step into Ricciya and enter a space designed for the modern gentleman — refined, comfortable, and
                  uncompromising in quality.
                </p>
              </Reveal>
              <Reveal delay={400}>
                <div className="flex flex-wrap gap-4 items-center">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold-gradient text-dark font-bold hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-0.5 transition-all"
                  >
                    Learn More
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                    <div className="flex -space-x-3">
                      {[
                        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
                        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
                      ].map((src, i) => (
                        <img key={i} src={src} alt="" className="w-10 h-10 rounded-full border-2 border-dark object-cover" />
                      ))}
                    </div>
                    <div>
                      <div className="text-gold text-sm font-bold">5000+ Clients</div>
                      <div className="text-xs text-white/50">Trust Ricciya</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="relative py-24 lg:py-32 bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Signature Services" title="Premium Grooming Menu" subtitle="Handcrafted services designed with precision and care. Transparent pricing. Exceptional results." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.name} delay={i * 80}>
                <div className="group relative h-full p-8 rounded-2xl bg-dark border border-white/5 hover:border-gold/40 transition-all hover-lift overflow-hidden">
                  {s.popular && (
                    <div className="absolute top-5 right-5 px-3 py-1 rounded-full bg-gold text-dark text-[10px] font-bold uppercase tracking-widest">
                      Popular
                    </div>
                  )}
                  <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-gold/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition" />
                  <div className="relative">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-display text-2xl font-bold text-white">{s.name}</h3>
                    </div>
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
                        Book
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="text-center mt-14">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gold-gradient text-dark font-bold hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-0.5 transition-all"
              >
                View Full Pricing
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS PREVIEW */}
      <section className="relative py-24 lg:py-32 bg-dark overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Client Voices" title="Trusted By Thousands" subtitle="Real stories from clients who choose Ricciya for their grooming experience." />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <div className="relative h-full p-8 rounded-2xl bg-dark-2 border border-white/5 hover:border-gold/40 transition hover-lift">
                  <svg className="absolute top-6 right-6 w-10 h-10 text-gold/20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 7h3v3H7c0 3 2 4 4 4v3c-5 0-7-3-7-7V7zm10 0h3v3h-3c0 3 2 4 4 4v3c-5 0-7-3-7-7V7z" />
                  </svg>
                  <StarRating count={t.rating} />
                  <p className="mt-5 text-white/80 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                  <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-4">
                    <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-gold/40" />
                    <div>
                      <div className="font-semibold text-white">{t.name}</div>
                      <div className="text-xs text-gold uppercase tracking-widest">{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="text-center mt-14">
              <Link
                href="/testimonials"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-gold/40 text-gold font-bold hover:bg-gold hover:text-dark transition-all"
              >
                Read More Reviews
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="relative py-24 lg:py-32 bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Our Craft" title="Styles Worth Showcasing" subtitle="A glimpse into the precision, detail, and style that defines the Ricciya experience." />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((g, i) => (
              <Reveal key={g.src} delay={i * 80}>
                <Link
                  href="/gallery"
                  className={`group relative block overflow-hidden rounded-2xl ${i === 0 || i === 3 ? "row-span-2 aspect-[3/4] md:aspect-auto md:h-full" : "aspect-square"}`}
                >
                  <img src={g.src} alt={g.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-70 group-hover:opacity-90 transition" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition">
                    <div className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">Ricciya</div>
                    <div className="font-display text-xl font-bold text-white mt-1">{g.label}</div>
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gold text-dark flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2z" />
                    </svg>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="text-center mt-14">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gold-gradient text-dark font-bold hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-0.5 transition-all"
              >
                View Full Gallery
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=2000&h=1000&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/90 to-dark/70" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-6">
              <span className="w-8 h-px bg-gold" /> Your Next Chapter
              <span className="w-8 h-px bg-gold" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Ready For Your <span className="text-gradient-gold">Next Look?</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10">
              Book your appointment today and experience the Ricciya difference. Precision, style, and confidence — all in one visit.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <Link
              href="/book"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gold-gradient text-dark font-bold text-lg hover:shadow-2xl hover:shadow-gold/40 hover:-translate-y-1 transition-all"
            >
              Book Appointment
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
