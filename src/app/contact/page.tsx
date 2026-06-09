"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.email.trim()) e.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email";
    if (!form.phone.trim()) e.phone = "Please enter your phone";
    if (!form.subject.trim()) e.subject = "Please enter a subject";
    if (!form.message.trim()) e.message = "Please enter your message";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const info = [
    { title: "Address", text: "123 Premium Avenue\nDowntown, NY 10001", icon: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1118 0zM12 13a3 3 0 100-6 3 3 0 000 6z" },
    { title: "Phone", text: "+1 (555) 123-4567", icon: "M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.7a16 16 0 006.3 6.3l1.3-1.3a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z" },
    { title: "Email", text: "hello@ricciya.com", icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6" },
    { title: "Working Hours", text: "Mon–Fri 9AM–8PM\nSat 9AM–7PM\nSun 10AM–5PM", icon: "M12 2a10 10 0 100 20 10 10 0 000-20zM12 6v6l4 2" },
  ];

  const socials = [
    { name: "Instagram", handle: "@ricciya.barber", path: "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10zm6-.5a1 1 0 100 2 1 1 0 000-2z" },
    { name: "Facebook", handle: "Ricciya Barber Shop", path: "M13 22v-8h3l1-4h-4V7.5c0-1.2.5-2 2-2h2V2h-3c-3 0-5 1.8-5 5v3H6v4h3v8h4z" },
    { name: "TikTok", handle: "@ricciya", path: "M19 8.5a6.5 6.5 0 01-5-2.3V15a5 5 0 11-5-5v3a2 2 0 102 2V2h3a4 4 0 004 3.5v3z" },
    { name: "WhatsApp", handle: "+1 (555) 123-4567", path: "M20 3.5A11 11 0 003.2 17l-1 4 4.3-1.1A11 11 0 1020 3.5z" },
  ];

  return (
    <>
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=2000&h=900&fit=crop" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/80 to-dark" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-6">
              <span className="w-8 h-px bg-gold" /> Get In Touch <span className="w-8 h-px bg-gold" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-5xl sm:text-7xl font-bold text-white leading-tight mb-6">
              Get In <span className="text-gradient-gold">Touch</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg sm:text-2xl text-white/70 max-w-3xl mx-auto">Questions, feedback, or booking inquiries — we'd love to hear from you.</p>
          </Reveal>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-dark-2 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {info.map((i, idx) => (
            <Reveal key={i.title} delay={idx * 100}>
              <div className="p-8 rounded-2xl bg-dark border border-white/5 hover:border-gold/40 transition hover-lift h-full">
                <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-5">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d={i.icon} />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">{i.title}</h3>
                <p className="text-white/60 text-sm whitespace-pre-line leading-relaxed">{i.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <Reveal>
            <div>
              <div className="text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-4">Send A Message</div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
                Let's Start A <span className="text-gradient-gold">Conversation</span>
              </h2>
              <p className="text-white/60 mb-8 leading-relaxed">
                Have a question about our services? Want to share feedback? Fill out the form and our team will get
                back to you within 24 hours.
              </p>
              <form onSubmit={submit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} error={errors.name} />
                  <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} error={errors.email} />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} error={errors.phone} />
                  <Field label="Subject" value={form.subject} onChange={(v) => setForm({ ...form, subject: v })} error={errors.subject} />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-white/70 font-semibold mb-2">Message</label>
                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`w-full px-5 py-4 rounded-xl bg-dark-2 border ${errors.message ? "border-red-500" : "border-white/10"} text-white placeholder-white/30 focus:border-gold focus:outline-none transition`}
                    placeholder="Tell us what's on your mind..."
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-2">{errors.message}</p>}
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gold-gradient text-dark font-bold hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-0.5 transition-all disabled:opacity-60"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                </button>
                {status === "success" && (
                  <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-300 text-sm">
                    ✓ Thank you! Your message has been sent. We'll be in touch soon.
                  </div>
                )}
                {status === "error" && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
                    Something went wrong. Please try again or call us directly.
                  </div>
                )}
              </form>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="h-full min-h-[500px] rounded-2xl overflow-hidden border border-white/10">
              <iframe
                title="Ricciya location"
                src="https://www.google.com/maps?q=New+York&output=embed"
                className="w-full h-full min-h-[500px] filter grayscale contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Socials */}
      <section className="py-24 bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Follow Us" title="Join The Ricciya Community" subtitle="Stay inspired with daily cuts, beard transformations, and behind-the-scenes content." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {socials.map((s, i) => (
              <Reveal key={s.name} delay={i * 100}>
                <a href="#" className="group block p-8 rounded-2xl bg-dark border border-white/5 hover:border-gold/40 transition hover-lift">
                  <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-5 group-hover:bg-gold group-hover:text-dark transition">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d={s.path} /></svg>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-1">{s.name}</h3>
                  <p className="text-gold text-sm">{s.handle}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.2em] text-white/70 font-semibold mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-5 py-4 rounded-xl bg-dark-2 border ${error ? "border-red-500" : "border-white/10"} text-white placeholder-white/30 focus:border-gold focus:outline-none transition`}
        placeholder={`Your ${label.toLowerCase()}`}
      />
      {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
    </div>
  );
}
