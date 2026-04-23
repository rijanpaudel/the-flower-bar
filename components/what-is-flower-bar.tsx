"use client";

import { motion } from "framer-motion";
import { Flower2, Sparkles, Heart } from "lucide-react";

const features = [
  {
    icon: Flower2,
    title: "Garden-fresh stems",
    body: "Sourced weekly from local growers — peonies, garden roses, ranunculus, eucalyptus, trailing vines.",
  },
  {
    icon: Sparkles,
    title: "Styled to the room",
    body: "We design each bar to match your aesthetic — heirloom florals, romantic wildflower, or moody modern.",
  },
  {
    icon: Heart,
    title: "Guests leave with a keepsake",
    body: "A bouquet they built themselves — wrapped, ribboned, and ready to remember the night by.",
  },
];

export default function WhatIsFlowerBar() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-ivory py-28 md:py-40"
    >
      <div className="container-editorial grid gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Left — sticky headline */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="eyebrow mb-8"
          >
            02 — The Experience
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="serif-display text-[clamp(2.8rem,6vw,5.2rem)] text-ink"
          >
            A floral bar
            <br />
            <span className="italic">your guests</span>
            <br />
            won&apos;t stop talking about.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-10 max-w-md font-sans text-[15px] leading-relaxed text-ink-soft"
          >
            Imagine a long wooden bar lined with buckets of peonies, eucalyptus,
            and silk ribbon. Soft music. Candlelight. Every guest steps up,
            chooses their stems, and leaves with something they made with their
            own hands. That&apos;s the Flower Bar.
          </motion.p>

          <motion.a
            href="#how"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="btn-ghost mt-10"
          >
            See how it works
          </motion.a>
        </div>

        {/* Right — split image + feature list */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] md:aspect-[16/11]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[1600ms] hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=2000&q=80')",
              }}
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-ivory">
              <div>
                <p className="font-display text-2xl italic">Build-your-own</p>
                <p className="font-sans text-[10px] uppercase tracking-widest2 opacity-80">
                  An interactive floral moment
                </p>
              </div>
              <span className="font-sans text-[10px] uppercase tracking-widest2 opacity-80">
                Fig. 01
              </span>
            </div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.8 }}
                className="group relative border-t border-ink/15 pt-6"
              >
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-rose-petal/60 text-rose-mauve transition-all duration-500 group-hover:bg-rose-dust group-hover:text-ivory group-hover:rotate-6">
                  <f.icon size={18} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-2xl text-ink">{f.title}</h3>
                <p className="mt-2 font-sans text-[13px] leading-relaxed text-ink-soft">
                  {f.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
