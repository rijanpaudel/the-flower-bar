"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Instagram } from "lucide-react";

const links = [
  { href: "#experience", label: "The Experience" },
  { href: "#events", label: "Events" },
  { href: "#how", label: "How It Works" },
  { href: "#gallery", label: "Gallery" },
  { href: "#packages", label: "Packages" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ivory/70 backdrop-blur-xl border-b border-ink/5"
            : "bg-transparent"
        }`}
      >
        <div className="container-editorial flex items-center justify-between py-5 md:py-6">
          <a
            href="#top"
            className="group flex items-center gap-3"
            aria-label="The Flower Bar home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 group-hover:border-rose-mauve group-hover:rotate-12">
              <span className="font-display text-[13px] text-ink group-hover:text-rose-mauve">
                ✿
              </span>
            </span>
            <span className="font-display text-[17px] tracking-[0.25em] text-ink uppercase">
              The Flower Bar
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="link-underline text-[11px] uppercase tracking-widest2 text-ink-soft hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#inquiry"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-[11px] uppercase tracking-widest2 text-ink transition-all duration-500 hover:border-ink hover:bg-ink hover:text-ivory"
            >
              Inquire
            </a>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-ink/20"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ivory"
          >
            <div className="container-editorial flex items-center justify-between py-5 md:py-6">
              <span className="font-display text-[17px] tracking-[0.25em] text-ink uppercase">
                The Flower Bar
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20"
              >
                <X size={18} />
              </button>
            </div>
            <div className="container-editorial mt-16 flex flex-col gap-8">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.6 }}
                  className="serif-display text-5xl text-ink"
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href="#inquiry"
                onClick={() => setOpen(false)}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="btn-primary group mt-8 w-fit"
              >
                Book Your Flower Bar
              </motion.a>
              <motion.a
                href="https://instagram.com/410.events"
                target="_blank"
                rel="noopener"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-4 inline-flex items-center gap-2 text-[12px] uppercase tracking-widest2 text-ink-soft"
              >
                <Instagram size={14} /> @410.events
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
