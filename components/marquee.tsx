"use client";

const items = [
  "Garden-Fresh Stems",
  "✿",
  "Interactive Bouquet Bars",
  "✿",
  "Weddings",
  "✿",
  "Bridal Showers",
  "✿",
  "Corporate Events",
  "✿",
  "Private Parties",
  "✿",
  "Hand-Tied with Ribbon",
  "✿",
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-ink/10 bg-ivory-200 py-6">
      <div className="marquee-track flex whitespace-nowrap items-center gap-10">
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`font-display text-[clamp(1.6rem,3vw,2.4rem)] shrink-0 ${
              item === "✿" ? "text-rose-dust" : "text-ink"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
      <style jsx>{`
        .marquee-track {
          animation: marquee 45s linear infinite;
          width: max-content;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}
