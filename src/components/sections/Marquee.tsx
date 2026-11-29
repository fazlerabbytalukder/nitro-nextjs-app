"use client";

import { useRef } from "react";
import { marqueeWords } from "@/data/site";
import { cn } from "@/lib/utils";
import { fMin, vars } from "@/lib/frame";
import { useMarquee } from "@/animations/useMarquee";

const bands = [
  { tilt: 3.5, reverse: true, tone: "bg-smoke text-white/35 max-lg:-translate-y-[55%]" },
  { tilt: -3, reverse: false, tone: "bg-nitro text-ink max-lg:translate-y-[35%]" },
];

function Words() {
  return (
    <ul aria-hidden className="flex shrink-0 items-center">
      {marqueeWords.map((word) => (
        <li key={word} className="flex items-center">
          <span className="px-[0.4em]">{word}</span>
          <span aria-hidden className="text-[0.5em]">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  const sectionRef = useRef<HTMLElement>(null);
  useMarquee(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="relative grid grid-cols-[minmax(0,1fr)] overflow-hidden bg-ink py-[10vw] md:py-[8vw] lg:py-[7vw]"
      style={vars({ "--marquee-size": fMin(88, 34) })}
    >
      <p className="sr-only">{marqueeWords.join(", ")}</p>

      {bands.map((band, index) => (
        <div
          key={index}
          data-marquee-band
          className={cn(
            "col-start-1 row-start-1 -mx-[5vw] min-w-0 self-center overflow-hidden py-[0.25em] font-display text-[length:var(--marquee-size)] font-black uppercase italic leading-none tracking-[-0.02em]",
            band.tone,
          )}
          style={{ transform: `rotate(${band.tilt}deg)` }}
        >
          <div
            data-marquee-track
            data-reverse={band.reverse}
            className="flex w-max whitespace-nowrap"
          >
            <Words />
            <Words />
          </div>
        </div>
      ))}
    </section>
  );
}
