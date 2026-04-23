"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "I",
    title: "Choose",
    caption: "The aesthetic",
    body: "We start with a consultation — your palette, your venue, your story. We design a floral bar in a style entirely your own.",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80",
  },
  {
    number: "II",
    title: "Build",
    caption: "The bouquet",
    body: "On the day, our team sets the bar — buckets of stems, greenery, silk ribbon. Guests step up and build their own arrangement.",
    image:
      "https://images.unsplash.com/photo-1457089328389-e5c7af90b5ce?auto=format&fit=crop&w=1400&q=80",
  },
  {
    number: "III",
    title: "Celebrate",
    caption: "The keepsake",
    body: "Every bouquet leaves wrapped, ribboned, and ready — a tactile memory of your night that lives on kitchen tables for days.",
    image:
      "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="relative bg-ivory-200 py-28 md:py-40 overflow-hidden"
    >
      <div className="container-editorial">
        <div className="mb-20 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="eyebrow mb-6 justify-center"
          >
            04 — The Process
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="serif-display mx-auto max-w-3xl text-[clamp(2.8rem,6vw,5rem)] text-ink text-balance"
          >
            Three simple steps,
            <br />
            <span className="italic">one unforgettable evening.</span>
          </motion.h2>
        </div>

        <div className="space-y-24 md:space-y-32">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className={`grid items-center gap-10 md:grid-cols-12 md:gap-16 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="md:col-span-7">
                <div className="group relative aspect-[4/5] overflow-hidden md:aspect-[5/4]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url(${step.image})` }}
                  />
                  <span className="absolute left-6 top-6 font-display text-[clamp(4rem,8vw,8rem)] text-ivory mix-blend-overlay leading-none">
                    {step.number}
                  </span>
                </div>
              </div>

              <div className="md:col-span-5">
                <p className="font-sans text-[11px] uppercase tracking-widest2 text-champagne-dark">
                  Step {step.number} — {step.caption}
                </p>
                <h3 className="mt-4 serif-display text-[clamp(3rem,6vw,5.5rem)] text-ink">
                  {step.title}.
                </h3>
                <p className="mt-6 max-w-md font-sans text-[15px] leading-relaxed text-ink-soft">
                  {step.body}
                </p>
                <div className="mt-8 h-px w-24 bg-rose-mauve/60" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
