"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

const services = [
  "Classic Haircut ($35)",
  "Skin Fade ($45)",
  "Buzz Cut ($25)",
  "Scissor Cut ($40)",
  "Beard Trim ($25)",
  "Beard Shaping ($30)",
  "Hot Towel Beard Service ($40)",
  "Haircut + Beard ($55)",
  "Premium Grooming Package ($85)",
  "VIP Package ($150)",
  "Kids Haircut ($20)",
];

const barbers = ["Any Available", "Marco Ricciya", "David Chen", "James Wilson", "Alex Rivera"];

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM",
];

export default function BookPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: services[0],
    barber: barbers[0],
    date: "",
    time: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.phone.trim()) e.phone = "Please enter your phone";
    if (!form.email.trim()) e.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email";
    if (!form.date) e.date = "Please select a date";
    if (!form.time) e.time = "Please select a time slot";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <section className="min-h-screen flex items-center justify-center pt-32 pb-20 bg-dark">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="w-24 h-24 mx-auto rounded-full bg-gold-gradient flex items-center justify-center shadow-2xl shadow-gold/30 mb-8">
            <svg className="w-12 h-12 text-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Appointment <span className="text-gradient-gold">Booked!</span>
          </h1>
          <p className="text-white/70 text-lg mb-3">Thank you, {form.name.split(" ")[0] || "friend"}.</p>
          <p className="text-white/60 mb-8">
            Your {form.service.toLowerCase()} appointment with {form.barber} is confirmed for {form.date} at {form.time}.
            A confirmation email has been sent to {form.email}.
          </p>
          <button
            onClick={() => {
              setStatus("idle");
              setForm({ name: "", phone: "", email: "", service: services[0], barber: barbers[0], date: "", time: "", notes: "" });
            }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-gold/40 text-gold font-bold hover:bg-gold hover:text-dark transition"
          >
            Book Another
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=2000&h=900&fit=crop" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/80 to-dark" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-6">
              <span className="w-8 h-px bg-gold" /> Reserve Your Chair <span className="w-8 h-px bg-gold" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-5xl sm:text-7xl font-bold text-white leading-tight mb-6">
              Book Your <span className="text-gradient-gold">Appointment</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg sm:text-2xl text-white/70 max-w-3xl mx-auto">Choose your service and preferred time. We'll take care of the rest.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={submit} className="p-8 sm:p-12 rounded-3xl bg-dark-2 border border-white/5 shadow-2xl">
            {/* Personal */}
            <SectionBlock eyebrow="Step 01" title="Personal Information" />
            <div className="grid sm:grid-cols-2 gap-5 mb-14">
              <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} error={errors.name} />
              <Field label="Phone Number" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} error={errors.phone} />
              <div className="sm:col-span-2">
                <Field label="Email Address" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} error={errors.email} />
              </div>
            </div>

            {/* Service */}
            <SectionBlock eyebrow="Step 02" title="Service & Barber" />
            <div className="grid sm:grid-cols-2 gap-5 mb-14">
              <Select label="Service" value={form.service} options={services} onChange={(v) => setForm({ ...form, service: v })} />
              <Select label="Preferred Barber" value={form.barber} options={barbers} onChange={(v) => setForm({ ...form, barber: v })} />
            </div>

            {/* Date Time */}
            <SectionBlock eyebrow="Step 03" title="Date & Time" />
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-white/70 font-semibold mb-2">Date</label>
                <input
                  type="date"
                  value={form.date}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={`w-full px-5 py-4 rounded-xl bg-dark border ${errors.date ? "border-red-500" : "border-white/10"} text-white focus:border-gold focus:outline-none transition`}
                />
                {errors.date && <p className="text-red-400 text-xs mt-2">{errors.date}</p>}
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-white/70 font-semibold mb-2">Time Slot</label>
                <select
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className={`w-full px-5 py-4 rounded-xl bg-dark border ${errors.time ? "border-red-500" : "border-white/10"} text-white focus:border-gold focus:outline-none transition`}
                >
                  <option value="">Select a time</option>
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                {errors.time && <p className="text-red-400 text-xs mt-2">{errors.time}</p>}
              </div>
            </div>

            {/* Notes */}
            <SectionBlock eyebrow="Step 04" title="Additional Notes" />
            <textarea
              rows={4}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Anything we should know? Preferred style, allergies, etc. (optional)"
              className="w-full px-5 py-4 rounded-xl bg-dark border border-white/10 text-white placeholder-white/30 focus:border-gold focus:outline-none transition mb-10"
            />

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-4 mb-10 p-6 rounded-2xl bg-dark border border-white/5">
              {[
                { t: "Instant Confirmation", d: "Email sent right away" },
                { t: "Flexible Reschedule", d: "Easy to change times" },
                { t: "Reminder SMS", d: "Text before appointment" },
              ].map((f) => (
                <div key={f.t} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/30 text-gold flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{f.t}</div>
                    <div className="text-white/50 text-xs">{f.d}</div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-gold-gradient text-dark font-bold text-lg hover:shadow-2xl hover:shadow-gold/40 hover:-translate-y-0.5 transition-all disabled:opacity-60"
            >
              {status === "sending" ? "Booking..." : "Book Appointment"}
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </button>
            {status === "error" && (
              <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm text-center">
                Something went wrong. Please try again or call us at +1 (555) 123-4567.
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

function SectionBlock({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <span className="text-gold text-xs font-bold uppercase tracking-[0.3em]">{eyebrow}</span>
      <span className="flex-1 h-px bg-gradient-to-r from-gold/40 to-transparent" />
      <h3 className="font-display text-2xl font-bold text-white">{title}</h3>
    </div>
  );
}

function Field({ label, value, onChange, error, type = "text" }: { label: string; value: string; onChange: (v: string) => void; error?: string; type?: string }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.2em] text-white/70 font-semibold mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-5 py-4 rounded-xl bg-dark border ${error ? "border-red-500" : "border-white/10"} text-white placeholder-white/30 focus:border-gold focus:outline-none transition`}
        placeholder={`Your ${label.toLowerCase()}`}
      />
      {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
    </div>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.2em] text-white/70 font-semibold mb-2">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-5 py-4 rounded-xl bg-dark border border-white/10 text-white focus:border-gold focus:outline-none transition"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
