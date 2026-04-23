"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Quote } from "lucide-react";

const quotes = [
  {
    text: "The Flower Bar wasn't just decor — it was the *event*. Our guests are still texting me photos of the bouquets they took home two months later.",
    name: "Elise & James",
    role: "Wedding · 180 guests",
  },
  {
    text: "Bristol and her team turned a quiet afternoon bridal shower into the moment everyone now references when they plan their own. Just extraordinary.",
    name: "Margaret H.",
    role: "Mother of the bride",
  },
  {
    text: "We booked the Flower Bar for a client appreciation dinner. Every single guest walked out holding a bouquet and a business card. Our best ROI of the quarter.",
    name: "Devon Okafor",
    role: "Director of Client Experience",
  },
  {
    text: "I've never seen a room full of adults go that quiet. Watching everyone build their bouquets — it was like they'd all stepped into a secret garden.",
    name: "Claire Whitmore",
    role: "50th birthday host",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % quotes.length), 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative bg-rose-petal/40 py-28 md:py-40 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-20 h-80 w-80 rounded-full bg-rose-blush/40 blur-3xl animate-slow-drift"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-sage-light/30 blur-3xl animate-slow-drift"
      />

      <div className="container-editorial relative">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="eyebrow mb-6 justify-center text-center"
        >
          06 — In their words
        </motion.p>

        <div className="relative mx-auto max-w-4xl text-center">
          <Quote
            size={48}
            strokeWidth={1}
            className="mx-auto mb-6 text-rose-mauve/60"
          />

          <div className="relative min-h-[280px] md:min-h-[240px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="serif-display text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.2] text-ink italic text-balance"
              >
                &ldquo;{quotes[i].text}&rdquo;
                <footer className="mt-10 not-italic">
                  <p className="font-display text-xl text-ink">
                    {quotes[i].name}
                  </p>
                  <p className="mt-1 font-sans text-[11px] uppercase tracking-widest2 text-ink-soft">
                    {quotes[i].role}
                  </p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-center gap-3">
            {quotes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                className={`h-1 transition-all duration-500 ${
                  idx === i
                    ? "w-10 bg-rose-mauve"
                    : "w-4 bg-ink/20 hover:bg-ink/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
