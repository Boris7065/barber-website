"use client";

import { useMemo, useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

function StarRating({ count, size = "w-4 h-4" }: { count: number; size?: string }) {
  return (
    <div className="flex gap-1 text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`${size} ${i < count ? "" : "text-white/20"}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

const reviewsData = [
  { name: "James Carter", rating: 5, text: "Ricciya is on another level. The attention to detail, the atmosphere, and the skill of the barbers make every visit feel like a luxury experience. I won't go anywhere else.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop", date: "2 weeks ago" },
  { name: "Marcus Lee", rating: 5, text: "I've been coming here for two years and I've never left disappointed. Their skin fades are the sharpest in the city. Highly recommended — worth every penny.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop", date: "1 month ago" },
  { name: "David Rodriguez", rating: 5, text: "Walked in stressed, walked out feeling like a new man. The hot towel beard service is a game changer. This is my new barber shop for life.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop", date: "3 weeks ago" },
  { name: "Michael Thompson", rating: 5, text: "Professional from the moment I walked in. Marco took time to understand what I wanted and delivered beyond expectations. The shop itself is beautiful.", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop", date: "5 days ago" },
  { name: "Chris Walker", rating: 5, text: "The best haircut I've had in years. David is an artist with the clippers. The premium package is absolutely worth it — you leave feeling like a million bucks.", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop", date: "1 week ago" },
  { name: "Robert Kim", rating: 5, text: "Finally found my barber. Alex is fantastic — patient, skilled, and genuinely cares about how you look. The coffee and atmosphere are just bonus.", img: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=400&fit=crop", date: "2 months ago" },
  { name: "Daniel O'Connor", rating: 4, text: "Great experience overall. Very professional and the cut was exactly what I asked for. Would be 5 stars if wait time was a bit shorter.", img: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=400&h=400&fit=crop", date: "3 days ago" },
  { name: "Ethan Brooks", rating: 5, text: "Ricciya has completely changed my grooming routine. The beard service alone is worth the trip. James is a magician with a straight razor.", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop", date: "4 days ago" },
  { name: "Ryan Patel", rating: 5, text: "I've been to barbers across the city and Ricciya is easily the best. Quality, consistency, and professionalism every single time. Book ahead — they're busy for a reason.", img: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=400&h=400&fit=crop", date: "6 days ago" },
  { name: "Adam Sinclair", rating: 5, text: "The VIP package is everything. Hot towel, facial, haircut, beard — two hours of pure relaxation and I walked out looking better than I have in years.", img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop", date: "1 week ago" },
  { name: "Tyler Bennett", rating: 5, text: "A premium experience from start to finish. The shop is immaculate, the barbers are friendly, and the cuts are always on point. Worth every dollar.", img: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=400&h=400&fit=crop", date: "2 weeks ago" },
  { name: "Sean Morrison", rating: 5, text: "My 12-year-old son had his first 'real' haircut here. Alex made him comfortable and gave him a cut he was proud of. We'll be back for years.", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop", date: "3 weeks ago" },
  { name: "Luis Fernandez", rating: 5, text: "As someone who's particular about hair, I'm impressed by how much Marco listens before picking up the clippers. The result is always exactly right.", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&h=400&fit=crop", date: "1 month ago" },
  { name: "Kevin Walsh", rating: 5, text: "Ricciya is a gem. The attention to detail, the welcoming environment, the expert barbers — it's the full package. I recommend it to everyone.", img: "https://images.unsplash.com/photo-1542596594-649edbc13630?w=400&h=400&fit=crop", date: "1 month ago" },
  { name: "Jonathan Pierce", rating: 5, text: "Got a last-minute appointment for a wedding and they squeezed me in. My cut looked amazing in photos. True professionals who care about their clients.", img: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&h=400&fit=crop", date: "2 months ago" },
  { name: "Nathan Cruz", rating: 4, text: "Solid haircut, great conversation, fair price. The only thing keeping it from 5 stars is I wish appointments ran a bit longer — felt slightly rushed.", img: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&h=400&fit=crop", date: "2 months ago" },
  { name: "Isaac Newton", rating: 5, text: "Best beard trim in town. James takes his time and the hot towel service is therapeutic. I leave every time feeling refreshed and confident.", img: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=400&h=400&fit=crop", date: "5 days ago" },
  { name: "Owen Hartley", rating: 5, text: "From booking to checkout, everything is seamless. The online booking system is great and the barbers are punctual. Highly recommend the Premium Grooming Package.", img: "https://images.unsplash.com/photo-1563306406-e66174fa3787?w=400&h=400&fit=crop", date: "1 week ago" },
  { name: "Mason Reed", rating: 5, text: "Been a client for 3 years. Marco and the team consistently deliver. The shop has a great vibe — feels like a neighborhood spot but with five-star quality.", img: "https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=400&h=400&fit=crop", date: "2 weeks ago" },
  { name: "Gabriel Stone", rating: 5, text: "Ricciya raised the bar for what a barber shop can be. I've brought my father, my brother, and my best friend — all of them are now regulars.", img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop", date: "3 weeks ago" },
  { name: "Henry Dawson", rating: 5, text: "Incredible attention to detail. David lined me up so sharp I could cut myself on it. This place is worth driving across town for.", img: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400&h=400&fit=crop", date: "1 month ago" },
];

export default function TestimonialsPage() {
  const [filter, setFilter] = useState<number | "all">("all");
  const filtered = useMemo(
    () => (filter === "all" ? reviewsData : reviewsData.filter((r) => r.rating === filter)),
    [filter]
  );

  return (
    <>
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=2000&h=900&fit=crop" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/80 to-dark" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-6">
              <span className="w-8 h-px bg-gold" /> Client Reviews <span className="w-8 h-px bg-gold" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-5xl sm:text-7xl font-bold text-white leading-tight mb-6">
              What Our Clients <span className="text-gradient-gold">Say</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg sm:text-2xl text-white/70 max-w-3xl mx-auto">Real stories from real clients who trust Ricciya.</p>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-dark-2 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            ["5000+", "Happy Clients"],
            ["10+", "Years Experience"],
            ["10000+", "Haircuts Completed"],
            ["4.9★", "Average Rating"],
          ].map(([n, l], i) => (
            <Reveal key={l} delay={i * 100}>
              <div className="text-center p-6 rounded-2xl bg-dark border border-white/5 hover:border-gold/40 transition">
                <div className="font-display text-5xl font-bold text-gradient-gold">{n}</div>
                <div className="text-xs uppercase tracking-[0.25em] text-white/60 mt-3">{l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Reviews" title="Latest Testimonials" subtitle="Filter reviews by rating to see what clients love most about Ricciya." />
          <Reveal>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {(["all", 5, 4, 3] as const).map((f) => (
                <button
                  key={String(f)}
                  onClick={() => setFilter(f as number | "all")}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all ${
                    filter === f
                      ? "bg-gold-gradient text-dark shadow-lg shadow-gold/30"
                      : "bg-dark-2 border border-white/10 text-white/70 hover:border-gold/40 hover:text-gold"
                  }`}
                >
                  {f === "all" ? "All Reviews" : `${f} Star${f > 1 ? "s" : ""}`}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((t, i) => (
              <Reveal key={t.name + i} delay={(i % 6) * 80}>
                <div className="relative h-full p-8 rounded-2xl bg-dark-2 border border-white/5 hover:border-gold/40 transition hover-lift">
                  <svg className="absolute top-6 right-6 w-10 h-10 text-gold/20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 7h3v3H7c0 3 2 4 4 4v3c-5 0-7-3-7-7V7zm10 0h3v3h-3c0 3 2 4 4 4v3c-5 0-7-3-7-7V7z" />
                  </svg>
                  <StarRating count={t.rating} />
                  <p className="mt-5 text-white/80 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                  <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-4">
                    <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-gold/40" />
                    <div className="flex-1">
                      <div className="font-semibold text-white">{t.name}</div>
                      <div className="text-xs text-white/50">{t.date}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
