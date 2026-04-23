"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const tiers = [
  {
    name: "The Posy",
    guests: "Up to 30 guests",
    starting: "$850",
    description:
      "Our intimate bar — perfect for showers, dinners, and gatherings in the round.",
    features: [
      "4 seasonal floral varieties",
      "Ribbon, shears, wrapping paper",
      "1.5 hours of active service",
      "Styled bar setup & breakdown",
    ],
  },
  {
    name: "The Garden",
    guests: "Up to 80 guests",
    starting: "$1,850",
    description:
      "Our signature experience — lush, generous, and designed for a full evening of blooming.",
    features: [
      "7 seasonal floral varieties + greenery",
      "Silk ribbon, custom wrapping, calligraphy tags",
      "3 hours of active service + 2 attendants",
      "Full custom styling consultation",
    ],
    featured: true,
  },
  {
    name: "The Estate",
    guests: "100+ guests",
    starting: "Inquire",
    description:
      "Bespoke floral installations — multi-bar setups, venue-wide design, and custom brand activations.",
    features: [
      "Unlimited premium floral menu",
      "Dedicated floral director + event captain",
      "Custom signage & photo moments",
      "Pre-event design board & tastings",
    ],
  },
];

export default function Packages() {
  return (
    <section
      id="packages"
      className="relative bg-ivory py-28 md:py-40 overflow-hidden"
    >
      <div className="container-editorial">
        <div className="mb-20 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="eyebrow mb-6 justify-center"
          >
            07 — Invest in the moment
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="serif-display mx-auto max-w-3xl text-[clamp(2.8rem,6vw,5rem)] text-ink text-balance"
          >
            Packages, <span className="italic">personalized.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl font-sans text-[14px] leading-relaxed text-ink-soft"
          >
            A starting framework — every Flower Bar is tailored to your venue,
            palette, and guest count. Reach out for a custom proposal.
          </motion.p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.12, duration: 0.9 }}
              className={`group relative flex flex-col p-10 transition-all duration-700 ${
                tier.featured
                  ? "bg-ink text-ivory md:-my-4 md:py-14 shadow-soft"
                  : "bg-ivory-200 text-ink hover:bg-rose-petal/40"
              }`}
            >
              {tier.featured && (
                <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne px-4 py-1.5 font-sans text-[10px] uppercase tracking-widest2 text-ink">
                  Most chosen
                </span>
              )}
              <div className="mb-8">
                <p
                  className={`font-sans text-[10px] uppercase tracking-widest2 ${
                    tier.featured ? "text-ivory/60" : "text-ink-soft"
                  }`}
                >
                  {tier.guests}
                </p>
                <h3 className="mt-3 serif-display text-5xl">{tier.name}</h3>
                <p
                  className={`mt-4 max-w-[18rem] font-sans text-[13px] leading-relaxed ${
                    tier.featured ? "text-ivory/75" : "text-ink-soft"
                  }`}
                >
                  {tier.description}
                </p>
              </div>

              <ul
                className={`mb-10 space-y-3 border-t pt-6 ${
                  tier.featured ? "border-ivory/20" : "border-ink/10"
                }`}
              >
                {tier.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 font-sans text-[13px] leading-relaxed"
                  >
                    <span
                      className={`mt-2 h-1 w-1 rounded-full flex-shrink-0 ${
                        tier.featured ? "bg-rose-petal" : "bg-rose-mauve"
                      }`}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <p
                  className={`font-sans text-[10px] uppercase tracking-widest2 ${
                    tier.featured ? "text-ivory/60" : "text-ink-soft"
                  }`}
                >
                  Starting from
                </p>
                <p className="mt-2 font-display text-4xl">{tier.starting}</p>
                <a
                  href="#inquiry"
                  className={`mt-8 inline-flex items-center gap-2 border-b pb-1 text-[11px] uppercase tracking-widest2 transition-all ${
                    tier.featured
                      ? "border-ivory/30 text-ivory hover:border-ivory"
                      : "border-ink/30 text-ink hover:border-ink"
                  }`}
                >
                  Inquire about {tier.name} <ArrowRight size={12} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
