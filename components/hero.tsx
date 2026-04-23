"use client";

import { motion } from "framer-motion";
import { ArrowRight, Flower2 } from "lucide-react";

const stagger = {
  animate: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
};
const rise = {
  initial: { y: 60, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden bg-ivory"
    >
      {/* Background image */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=2400&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/20 via-ivory/10 to-ivory" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-transparent" />
      </motion.div>

      {/* Floating decorative labels */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute left-6 top-1/2 hidden -translate-y-1/2 -rotate-90 md:block"
      >
        <span className="font-sans text-[10px] uppercase tracking-widest2 text-ivory/80">
          Est. 2024 — Bloomed with intention
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute right-8 top-28 hidden md:flex items-center gap-2 rounded-full border border-ivory/40 bg-ivory/10 px-4 py-2 backdrop-blur-md"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-rose-petal animate-pulse" />
        <span className="font-sans text-[10px] uppercase tracking-widest2 text-ivory">
          Now booking 2026 events
        </span>
      </motion.div>

      {/* Content */}
      <div className="container-editorial relative z-10 flex min-h-[100svh] flex-col justify-end pb-20 pt-40 md:pb-28">
        <motion.div variants={stagger} initial="initial" animate="animate" className="max-w-5xl">
          <motion.p variants={rise} className="eyebrow text-ivory/90 mb-6">
            A hand-built floral experience
          </motion.p>

          <motion.h1
            variants={rise}
            className="serif-display text-ivory text-[clamp(3.2rem,10vw,9rem)] font-light text-balance"
          >
            Where the bouquet
            <br />
            <span className="italic font-serif font-light">is the celebration.</span>
          </motion.h1>

          <motion.div
            variants={rise}
            className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-md font-sans text-[15px] leading-relaxed text-ivory/85">
              Guests step up to a bar of garden-fresh stems, greenery, and
              ribbon — and walk away with a bouquet they built themselves. Pure,
              tactile, unforgettable.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="#inquiry" className="btn-primary group">
                <span className="relative z-10">Book Your Flower Bar</span>
                <ArrowRight
                  size={16}
                  className="relative z-10 transition-transform duration-500 group-hover:translate-x-1"
                />
                <span className="absolute inset-0 -translate-x-full bg-rose-mauve transition-transform duration-500 group-hover:translate-x-0" />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-3 text-[12px] uppercase tracking-widest2 text-ivory/90 hover:text-rose-petal transition-colors"
              >
                <Flower2 size={14} /> What is the Flower Bar?
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-20 flex items-end justify-between border-t border-ivory/20 pt-6 text-ivory/80"
        >
          <div className="font-sans text-[10px] uppercase tracking-widest2">
            01 — The Experience
          </div>
          <div className="hidden md:block font-sans text-[10px] uppercase tracking-widest2">
            Scroll to bloom ↓
          </div>
          <div className="font-sans text-[10px] uppercase tracking-widest2">
            Zechariah 4:10
          </div>
        </motion.div>
      </div>
    </section>
  );
}
