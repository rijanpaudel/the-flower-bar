"use client";

import { Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      {/* Massive brand wordmark */}
      <div className="container-editorial pt-20 md:pt-28">
        <p className="font-display text-[clamp(4rem,16vw,16rem)] leading-[0.9] text-ivory/95">
          The Flower
          <br />
          <span className="italic text-rose-petal">Bar.</span>
        </p>
      </div>

      <div className="container-editorial mt-16 grid gap-12 border-t border-ivory/15 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-2xl italic text-ivory/90 max-w-md leading-relaxed">
            Bloomed with intention — dedicated to serving you and making all
            your event dreams come true.
          </p>
          <p className="mt-6 font-sans text-[11px] uppercase tracking-widest2 text-ivory/50">
            Zechariah 4:10
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="font-sans text-[10px] uppercase tracking-widest2 text-ivory/50 mb-5">
            Navigate
          </p>
          <ul className="space-y-3 font-sans text-[13px]">
            {[
              ["Experience", "#experience"],
              ["Events", "#events"],
              ["How It Works", "#how"],
              ["Gallery", "#gallery"],
              ["Packages", "#packages"],
              ["Inquire", "#inquiry"],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="link-underline text-ivory/80 hover:text-ivory"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="font-sans text-[10px] uppercase tracking-widest2 text-ivory/50 mb-5">
            Reach us
          </p>
          <ul className="space-y-4 font-sans text-[13px] text-ivory/80">
            <li>
              <a
                href="https://instagram.com/410.events"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-3 link-underline hover:text-ivory"
              >
                <Instagram size={15} strokeWidth={1.5} /> @410.events
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@theflowerbar.com"
                className="inline-flex items-center gap-3 link-underline hover:text-ivory"
              >
                <Mail size={15} strokeWidth={1.5} /> hello@theflowerbar.com
              </a>
            </li>
            <li>
              <a
                href="tel:+18633700360"
                className="inline-flex items-center gap-3 link-underline hover:text-ivory"
              >
                <Phone size={15} strokeWidth={1.5} /> 863.370.0360
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-editorial flex flex-col items-start justify-between gap-4 border-t border-ivory/10 py-8 md:flex-row md:items-center">
        <p className="font-sans text-[10px] uppercase tracking-widest2 text-ivory/50">
          © {new Date().getFullYear()} The Flower Bar · All blooms reserved
        </p>
        <p className="font-sans text-[10px] uppercase tracking-widest2 text-ivory/50">
          Est. 2024 · Designed with devotion
        </p>
      </div>
    </footer>
  );
}
