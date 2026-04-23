"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const events = [
  {
    title: "Weddings",
    subtitle: "Ceremonies, welcome parties, day-after brunches",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80",
    accent: "from-rose-dust/80 to-rose-mauve/30",
  },
  {
    title: "Bridal Showers",
    subtitle: "Intimate afternoons, garden luncheons, tea parties",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1600&q=80",
    accent: "from-champagne/70 to-champagne-dark/30",
  },
  {
    title: "Corporate Events",
    subtitle: "Brand activations, client appreciation, holiday parties",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1600&q=80",
    accent: "from-sage/70 to-sage-deep/30",
  },
  {
    title: "Private Parties",
    subtitle: "Birthdays, anniversaries, girls' nights, milestones",
    image:
      "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=1600&q=80",
    accent: "from-rose-blush/80 to-rose-mauve/30",
  },
];

export default function EventTypes() {
  return (
    <section
      id="events"
      className="relative overflow-hidden bg-ink py-28 md:py-40 text-ivory"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1526666923127-b2970f64b422?auto=format&fit=crop&w=2000&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "grayscale(1)",
        }}
      />

      <div className="container-editorial relative">
        <div className="mb-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="eyebrow text-ivory/70 mb-6"
            >
              03 — Where we bloom
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="serif-display text-[clamp(2.8rem,6vw,5.2rem)] max-w-3xl text-ivory text-balance"
            >
              Built for the
              <span className="italic"> moments </span>
              that matter most.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-sm font-sans text-[14px] leading-relaxed text-ivory/70"
          >
            From black-tie weddings to Tuesday-night team dinners, the Flower
            Bar scales from 12 guests to 300+.
          </motion.p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {events.map((e, i) => (
            <motion.a
              key={e.title}
              href="#inquiry"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1, duration: 0.9 }}
              className="group relative block aspect-[5/6] overflow-hidden md:aspect-[5/4]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] ease-out group-hover:scale-110"
                style={{ backgroundImage: `url(${e.image})` }}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${e.accent} mix-blend-multiply opacity-50 transition-opacity duration-700 group-hover:opacity-80`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />

              <div className="relative flex h-full flex-col justify-between p-8 md:p-12">
                <div className="flex items-start justify-between">
                  <span className="font-sans text-[10px] uppercase tracking-widest2 text-ivory/80">
                    0{i + 1}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/40 text-ivory transition-all duration-500 group-hover:bg-ivory group-hover:text-ink group-hover:rotate-45">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <div className="transition-transform duration-700 group-hover:-translate-y-2">
                  <h3 className="serif-display text-5xl md:text-7xl text-ivory">
                    {e.title}
                  </h3>
                  <p className="mt-3 max-w-xs font-sans text-[13px] leading-relaxed text-ivory/80">
                    {e.subtitle}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
