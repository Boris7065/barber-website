import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

const team = [
  {
    name: "Marco Ricciya",
    position: "Master Barber & Founder",
    experience: "15 Years",
    bio: "The visionary behind Ricciya. Marco blends old-school barbering techniques with modern styling to create signature looks.",
    img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&h=700&fit=crop",
  },
  {
    name: "David Chen",
    position: "Senior Barber",
    experience: "10 Years",
    bio: "A fade specialist with an artistic eye. David is known for razor-sharp lines and meticulous attention to detail.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=700&fit=crop",
  },
  {
    name: "James Wilson",
    position: "Beard Stylist",
    experience: "8 Years",
    bio: "James is our beard grooming expert. His hot towel beard service has become a signature of the Ricciya experience.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=700&fit=crop",
  },
  {
    name: "Alex Rivera",
    position: "Junior Barber",
    experience: "5 Years",
    bio: "Trained under Marco himself, Alex brings fresh energy and the latest trends to every client in the chair.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=700&fit=crop",
  },
];

const values = [
  { title: "Excellence", text: "We pursue mastery in every cut, shave, and service we deliver." },
  { title: "Professionalism", text: "Courteous, punctual, and respectful — the standard of our craft." },
  { title: "Community", text: "Ricciya is more than a shop — it's a gathering place for gentlemen." },
  { title: "Innovation", text: "We honor tradition while embracing the latest techniques and styles." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=2000&h=900&fit=crop" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/80 to-dark" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-6">
              <span className="w-8 h-px bg-gold" /> Our Story <span className="w-8 h-px bg-gold" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-5xl sm:text-7xl font-bold text-white leading-tight mb-6">
              About <span className="text-gradient-gold">Ricciya</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg sm:text-2xl text-white/70 max-w-3xl mx-auto">Crafting confidence one haircut at a time.</p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=900&h=1100&fit=crop" alt="" className="rounded-2xl w-full shadow-2xl" />
              <div className="absolute -bottom-8 -right-8 bg-gold-gradient text-dark rounded-2xl p-8 shadow-2xl hidden md:block">
                <div className="font-display text-5xl font-bold">2014</div>
                <div className="text-xs uppercase tracking-widest font-semibold">Est.</div>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <div className="text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-4">Our Story</div>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
                A Neighborhood Shop, <span className="text-gradient-gold">A Premium Standard</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-white/70 text-lg leading-relaxed mb-5">
                Ricciya began with a simple belief: that a great haircut can change how you feel about yourself.
                Founded by master barber Marco Ricciya in 2014, our shop started as a modest neighborhood chair with
                an outsized commitment to quality.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <p className="text-white/60 leading-relaxed mb-5">
                Over a decade later, that commitment has not wavered. Every barber at Ricciya is hand-picked and
                extensively trained. Every product we use is chosen for its quality and performance. And every client
                who walks through our door receives the same personalized attention — because style, to us, is personal.
              </p>
            </Reveal>
            <Reveal delay={400}>
              <p className="text-white/60 leading-relaxed mb-8">
                Today, Ricciya is proud to be the destination of choice for professionals, students, and
                fashion-conscious individuals who understand that grooming is an investment in themselves.
              </p>
            </Reveal>
            <Reveal delay={500}>
              <Link href="/book" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold-gradient text-dark font-bold hover:shadow-xl hover:shadow-gold/30 transition">
                Book Your Visit
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-dark-2 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-4">Our Mission</div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-4xl sm:text-6xl font-bold text-white leading-tight mb-8">
              To deliver exceptional grooming experiences through <span className="text-gradient-gold">skill, professionalism, and personalized service.</span>
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-6 mt-16">
            {[
              { n: "Skill", d: "Master barbers trained to the highest standard." },
              { n: "Professionalism", d: "Respect, punctuality, and precision in every visit." },
              { n: "Personalization", d: "A tailored experience for your unique style and needs." },
            ].map((item, i) => (
              <Reveal key={item.n} delay={i * 120}>
                <div className="p-8 rounded-2xl bg-dark border border-white/5 hover:border-gold/40 transition hover-lift">
                  <div className="text-gold font-display text-4xl font-bold mb-3">0{i + 1}</div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">{item.n}</h3>
                  <p className="text-white/60 text-sm">{item.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Meet The Team" title="The Craftsmen Behind The Chair" subtitle="Every Ricciya barber is a trained professional with a passion for the craft." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 100}>
                <div className="group relative rounded-2xl overflow-hidden bg-dark-2 border border-white/5 hover:border-gold/40 transition hover-lift">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={m.img} alt={m.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent pointer-events-none" />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-dark/80 border border-gold/40 text-gold text-[10px] font-bold uppercase tracking-widest">
                    {m.experience}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-2xl font-bold text-white">{m.name}</h3>
                    <div className="text-gold text-xs uppercase tracking-[0.2em] font-semibold mt-1">{m.position}</div>
                    <p className="text-white/70 text-sm mt-3 opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-40 transition-all duration-500 overflow-hidden">
                      {m.bio}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Our Values" title="What We Stand For" subtitle="Four principles that guide every interaction and every service at Ricciya." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="relative p-8 rounded-2xl bg-dark border border-white/5 hover:border-gold/40 transition hover-lift h-full">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gold-gradient opacity-0 hover:opacity-100 transition rounded-t-2xl" />
                  <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold font-display text-2xl font-bold mb-6">
                    0{i + 1}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-3">{v.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
