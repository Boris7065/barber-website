"use client";

import { useMemo, useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

type Category = "All" | "Haircuts" | "Fades" | "Beard Styling" | "Shop Interior" | "Transformations";

const categories: Category[] = ["All", "Haircuts", "Fades", "Beard Styling", "Shop Interior", "Transformations"];

const images: { src: string; category: Exclude<Category, "All">; label: string }[] = [
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=1000&fit=crop", category: "Haircuts", label: "Classic Scissor Cut" },
  { src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&h=800&fit=crop", category: "Fades", label: "Skin Fade" },
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&h=1000&fit=crop", category: "Beard Styling", label: "Beard Trim & Shape" },
  { src: "https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=800&h=800&fit=crop", category: "Shop Interior", label: "Ricciya Interior" },
  { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&h=1000&fit=crop", category: "Fades", label: "Sharp Fade Work" },
  { src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=800&h=800&fit=crop", category: "Shop Interior", label: "Classic Tools" },
  { src: "https://images.unsplash.com/photo-1521490878406-d47e64dca30e?w=800&h=1000&fit=crop", category: "Haircuts", label: "Textured Crop" },
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=800&fit=crop", category: "Haircuts", label: "Modern Pompadour" },
  { src: "https://images.unsplash.com/photo-1634481538141-227b33c42a67?w=800&h=1000&fit=crop", category: "Beard Styling", label: "Full Beard Grooming" },
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&h=800&fit=crop", category: "Transformations", label: "Before & After" },
  { src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&h=1000&fit=crop", category: "Transformations", label: "Full Makeover" },
  { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&h=800&fit=crop", category: "Fades", label: "Taper Fade" },
  { src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=800&h=1000&fit=crop", category: "Shop Interior", label: "The Chair" },
  { src: "https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=800&h=800&fit=crop", category: "Shop Interior", label: "Ricciya Lounge" },
  { src: "https://images.unsplash.com/photo-1521490878406-d47e64dca30e?w=800&h=1000&fit=crop", category: "Haircuts", label: "Quiff Styling" },
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=800&fit=crop", category: "Fades", label: "High Fade" },
  { src: "https://images.unsplash.com/photo-1634481538141-227b33c42a67?w=800&h=1000&fit=crop", category: "Beard Styling", label: "Hot Towel Service" },
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&h=800&fit=crop", category: "Beard Styling", label: "Beard Line Up" },
  { src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&h=1000&fit=crop", category: "Haircuts", label: "Executive Cut" },
  { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&h=800&fit=crop", category: "Transformations", label: "Style Refresh" },
  { src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=800&h=1000&fit=crop", category: "Fades", label: "Bald Fade" },
  { src: "https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=800&h=800&fit=crop", category: "Shop Interior", label: "Mirrors & Marble" },
  { src: "https://images.unsplash.com/photo-1521490878406-d47e64dca30e?w=800&h=1000&fit=crop", category: "Transformations", label: "Total Restyle" },
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=800&fit=crop", category: "Beard Styling", label: "Beard & Mustache" },
  { src: "https://images.unsplash.com/photo-1634481538141-227b33c42a67?w=800&h=1000&fit=crop", category: "Haircuts", label: "Textured Fringe" },
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&h=800&fit=crop", category: "Fades", label: "Drop Fade" },
  { src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&h=1000&fit=crop", category: "Shop Interior", label: "Premium Products" },
  { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&h=800&fit=crop", category: "Haircuts", label: "Slick Back" },
  { src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=800&h=1000&fit=crop", category: "Transformations", label: "Confidence Boost" },
];

export default function GalleryPage() {
  const [active, setActive] = useState<Category>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === "All" ? images : images.filter((i) => i.category === active)),
    [active]
  );

  return (
    <>
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=2000&h=900&fit=crop" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/80 to-dark" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-6">
              <span className="w-8 h-px bg-gold" /> Portfolio <span className="w-8 h-px bg-gold" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-5xl sm:text-7xl font-bold text-white leading-tight mb-6">
              Our <span className="text-gradient-gold">Work</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg sm:text-2xl text-white/70 max-w-3xl mx-auto">See the transformations and styles created at Ricciya.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all ${
                    active === c
                      ? "bg-gold-gradient text-dark shadow-lg shadow-gold/30"
                      : "bg-dark-2 border border-white/10 text-white/70 hover:border-gold/40 hover:text-gold"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
            {filtered.map((img, i) => (
              <button
                key={`${img.src}-${i}`}
                onClick={() => setLightbox(i)}
                className="group relative block w-full mb-4 break-inside-avoid overflow-hidden rounded-2xl animate-fade-up"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${i % 3 === 0 ? "h-[400px]" : i % 3 === 1 ? "h-[300px]" : "h-[350px]"}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-60 group-hover:opacity-90 transition" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold">{img.category}</div>
                  <div className="font-display text-lg font-bold text-white mt-1">{img.label}</div>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gold text-dark flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] bg-dark/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Close"
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gold text-dark flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <button
            aria-label="Previous"
            className="absolute left-4 md:left-10 w-12 h-12 rounded-full border border-gold/40 text-gold flex items-center justify-center hover:bg-gold hover:text-dark transition"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox - 1 + filtered.length) % filtered.length);
            }}
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button
            aria-label="Next"
            className="absolute right-4 md:right-10 w-12 h-12 rounded-full border border-gold/40 text-gold flex items-center justify-center hover:bg-gold hover:text-dark transition"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % filtered.length);
            }}
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={filtered[lightbox].src} alt={filtered[lightbox].label} className="w-full max-h-[80vh] object-contain rounded-2xl" />
            <div className="text-center mt-6">
              <div className="text-gold text-xs uppercase tracking-[0.3em] font-semibold">{filtered[lightbox].category}</div>
              <div className="font-display text-2xl font-bold text-white mt-2">{filtered[lightbox].label}</div>
              <div className="text-white/50 text-sm mt-2">{lightbox + 1} / {filtered.length}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
