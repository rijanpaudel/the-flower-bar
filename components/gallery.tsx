"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

// Curated mix of tall / wide / square for editorial masonry rhythm
const images = [
  {
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    span: "row-span-2",
    label: "Amanda & Wells · Napa",
  },
  {
    src: "https://images.unsplash.com/photo-1470338745628-171cf53de3a8?auto=format&fit=crop&w=1200&q=80",
    span: "",
    label: "Peony Bar · Spring",
  },
  {
    src: "https://images.unsplash.com/photo-1515890435782-59a5bb6ec191?auto=format&fit=crop&w=1200&q=80",
    span: "",
    label: "Corporate Reveal",
  },
  {
    src: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=1200&q=80",
    span: "row-span-2",
    label: "Garden Shower",
  },
  {
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
    span: "",
    label: "Wildflower Build",
  },
  {
    src: "https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=1200&q=80",
    span: "",
    label: "Hand-tied",
  },
  {
    src: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1200&q=80",
    span: "row-span-2",
    label: "Moody Modern",
  },
  {
    src: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=1200&q=80",
    span: "",
    label: "The 4:10 Bar",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative bg-ivory py-28 md:py-40 overflow-hidden"
    >
      <div className="container-editorial">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="eyebrow mb-6"
            >
              05 — The Archive
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="serif-display text-[clamp(2.8rem,6vw,5rem)] max-w-3xl text-ink"
            >
              A season&apos;s worth of
              <span className="italic"> blooms.</span>
            </motion.h2>
          </div>
          <motion.a
            href="https://instagram.com/410.events"
            target="_blank"
            rel="noopener"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="btn-ghost"
          >
            <Instagram size={14} /> See more on Instagram
          </motion.a>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5 auto-rows-[180px] md:auto-rows-[240px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.8 }}
              className={`group relative overflow-hidden ${img.span}`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1800ms] ease-out group-hover:scale-110"
                style={{ backgroundImage: `url(${img.src})` }}
              />
              <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/30" />
              <div className="absolute bottom-4 left-4 right-4 translate-y-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-display text-lg italic text-ivory">
                  {img.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
