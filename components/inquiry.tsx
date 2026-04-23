"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const eventTypes = [
  "Wedding",
  "Bridal Shower",
  "Corporate Event",
  "Private Party",
  "Other",
];

export default function Inquiry() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "",
    date: "",
    guests: "",
    message: "",
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="inquiry"
      className="relative overflow-hidden bg-ivory-200 py-28 md:py-40"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=2000&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container-editorial relative grid gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Left side */}
        <div className="lg:col-span-5">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="eyebrow mb-6"
          >
            08 — Begin the conversation
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="serif-display text-[clamp(2.8rem,6vw,5rem)] text-ink"
          >
            Let&apos;s build
            <br />
            <span className="italic">something</span>
            <br />
            beautiful.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 max-w-sm font-sans text-[14px] leading-relaxed text-ink-soft"
          >
            Tell us about your event. We&apos;ll respond within 48 hours with a
            custom proposal, a design moodboard, and next steps.
          </motion.p>

          <div className="mt-14 space-y-6 border-t border-ink/10 pt-8">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-widest2 text-ink-soft">
                Direct line
              </p>
              <a
                href="tel:+18633700360"
                className="mt-1 block font-display text-2xl text-ink link-underline w-fit"
              >
                863.370.0360
              </a>
            </div>
            <div>
              <p className="font-sans text-[10px] uppercase tracking-widest2 text-ink-soft">
                Studio
              </p>
              <p className="mt-1 font-display text-2xl text-ink">
                By appointment only
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative bg-ivory p-8 md:p-12 shadow-soft"
          >
            {/* Decorative floral accent */}
            <span className="absolute -top-6 -right-6 flex h-16 w-16 items-center justify-center rounded-full bg-rose-mauve text-ivory font-display text-3xl">
              ✿
            </span>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="py-16 text-center"
              >
                <CheckCircle2
                  size={56}
                  strokeWidth={1.2}
                  className="mx-auto mb-6 text-sage"
                />
                <h3 className="serif-display text-4xl text-ink">
                  Inquiry received.
                </h3>
                <p className="mx-auto mt-4 max-w-sm font-sans text-[14px] text-ink-soft">
                  Thank you — we can&apos;t wait to design something stunning
                  for you. Keep an eye on your inbox within 48 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-8">
                <div className="grid gap-8 md:grid-cols-2">
                  <Field
                    label="Your name"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                    required
                  />
                  <Field
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    required
                  />
                </div>

                <div>
                  <label className="font-sans text-[10px] uppercase tracking-widest2 text-ink-soft">
                    Event type
                  </label>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {eventTypes.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setForm({ ...form, type: t })}
                        className={`rounded-full border px-5 py-2 font-sans text-[12px] uppercase tracking-widest2 transition-all duration-300 ${
                          form.type === t
                            ? "border-ink bg-ink text-ivory"
                            : "border-ink/20 text-ink-soft hover:border-ink/60 hover:text-ink"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                  <Field
                    label="Event date"
                    type="date"
                    value={form.date}
                    onChange={(v) => setForm({ ...form, date: v })}
                  />
                  <Field
                    label="Estimated guest count"
                    type="number"
                    value={form.guests}
                    onChange={(v) => setForm({ ...form, guests: v })}
                  />
                </div>

                <div>
                  <label className="font-sans text-[10px] uppercase tracking-widest2 text-ink-soft">
                    Tell us about your vision
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="mt-3 w-full border-b border-ink/20 bg-transparent pb-3 font-sans text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-rose-mauve focus:outline-none transition-colors"
                    placeholder="Venue, palette, any dreams or details..."
                  />
                </div>

                <button type="submit" className="btn-primary group">
                  <span className="relative z-10">Send Inquiry</span>
                  <Send
                    size={14}
                    className="relative z-10 transition-transform duration-500 group-hover:translate-x-1"
                  />
                  <span className="absolute inset-0 -translate-x-full bg-rose-mauve transition-transform duration-500 group-hover:translate-x-0" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="font-sans text-[10px] uppercase tracking-widest2 text-ink-soft">
        {label}
        {required && <span className="ml-1 text-rose-mauve">*</span>}
      </label>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="mt-3 w-full border-b border-ink/20 bg-transparent pb-3 font-sans text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-rose-mauve focus:outline-none transition-colors"
      />
    </div>
  );
}
