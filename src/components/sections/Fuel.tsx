"use client";

import { useRef } from "react";
import type { Flavour } from "@/types";
import { fuelFacts } from "@/data/site";
import { cn } from "@/lib/utils";
import { f, fMin, fy, vars } from "@/lib/frame";
import { useFuelReveal } from "@/animations/useFuelReveal";
import { LABEL_X } from "@/components/journey/CanSlot";
import LayeredCan from "@/components/journey/LayeredCan";
import CanImage from "@/components/ui/CanImage";

// callout anchors on the 1920 x 1098 frame (x = distance from the near edge)
const anchors = [
  { side: "left", x: 150, y: 360 },
  { side: "right", x: 150, y: 360 },
  { side: "left", x: 150, y: 760 },
  { side: "right", x: 150, y: 760 },
] as const;

type FuelProps = {
  flavour: Flavour;
};

export default function Fuel({ flavour }: FuelProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useFuelReveal(sectionRef);

  return (
    <section
      id="fuel"
      ref={sectionRef}
      aria-labelledby="fuel-title"
      className="h-frame relative overflow-hidden bg-ink"
      style={vars({
        "--eyebrow-y": fy(130),
        "--word-size": f(600),
        "--can-w": f(260),
        "--glow-w": f(900),
        "--text-w": f(380),
        "--line-w": f(190),
        "--value-size": fMin(110, 44),
        "--label-size": fMin(22, 14),
        "--note-size": fMin(16, 13),
      })}
    >
      <header className="relative z-10 px-5 pt-4 text-center md:pt-12 lg:absolute lg:inset-x-0 lg:top-(--eyebrow-y) lg:p-0">
        <p className="text-xs uppercase tracking-[0.35em] text-white/50 lg:text-sm">
          What&apos;s inside
        </p>
        <h2
          id="fuel-title"
          className="mt-3 font-display text-3xl font-black uppercase italic tracking-[-0.02em] md:text-4xl lg:sr-only"
        >
          Clean fuel, no crash
        </h2>
      </header>

      <div className="relative mx-auto mt-6 grid place-items-center py-6 lg:absolute lg:inset-0 lg:m-0 lg:p-0">
        {/* glow + outline word sit behind the can */}
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 aspect-square w-[110vw] -translate-x-1/2 -translate-y-1/2 rounded-full lg:w-(--glow-w)"
          style={{
            background: `radial-gradient(circle, color-mix(in srgb, ${flavour.color} 22%, transparent) 0%, transparent 62%)`,
          }}
        />
        <p
          aria-hidden
          data-fuel-word
          className="text-outline absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[42vw] font-black uppercase italic leading-none tracking-[-0.04em] lg:text-(length:--word-size)"
        >
          Fuel
        </p>

        <div
          data-fuel-can
          className="relative aspect-11/29 w-[36vw] md:w-[24vw] lg:w-(--can-w)"
        >
          <div className="h-full w-full [filter:drop-shadow(0_0_1.5px_rgb(255_255_255/0.3))_drop-shadow(0_30px_40px_rgb(0_0_0/0.6))]">
            {flavour.label ? (
              <LayeredCan
                label={flavour.label}
                alt={`${flavour.name} can`}
                labelX={LABEL_X.hero}
              />
            ) : (
              <CanImage flavour={flavour} sizes="(min-width: 768px) 20vw, 40vw" />
            )}
          </div>
        </div>
      </div>

      <ul className="relative grid grid-cols-2 gap-x-6 gap-y-10 px-5 pb-10 pt-6 md:grid-cols-4 md:px-8 md:pb-16 lg:static lg:block lg:p-0">
        {fuelFacts.map((fact, index) => {
          const anchor = anchors[index % anchors.length];
          const isLeft = anchor.side === "left";

          return (
            <li
              key={fact.label}
              data-fuel-item
              className={cn(
                "flex items-center gap-5 lg:absolute lg:top-(--y) lg:-translate-y-1/2",
                isLeft
                  ? "lg:left-(--x) lg:flex-row"
                  : "lg:right-(--x) lg:flex-row-reverse",
              )}
              style={vars({ "--x": f(anchor.x), "--y": fy(anchor.y) })}
            >
              <div
                className={cn(
                  "lg:w-(--text-w)",
                  isLeft ? "lg:text-right" : "lg:text-left",
                )}
              >
                <p className="overflow-hidden pr-[0.08em] font-display text-[11vw] font-black italic leading-none tracking-[-0.03em] text-nitro md:text-5xl lg:text-(length:--value-size)">
                  <span data-fuel-reveal className="inline-block">
                    <span data-fuel-count data-value={fact.value}>
                      {fact.value}
                    </span>
                    <span className="ml-[0.06em] text-[0.45em]">{fact.unit}</span>
                  </span>
                </p>
                <p className="mt-2 overflow-hidden">
                  <span
                    data-fuel-reveal
                    className="block text-sm font-medium uppercase tracking-[0.2em] lg:text-(length:--label-size)"
                  >
                    {fact.label}
                  </span>
                </p>
                <p className="overflow-hidden">
                  <span
                    data-fuel-reveal
                    className="block text-xs text-white/58 lg:text-(length:--note-size)"
                  >
                    {fact.note}
                  </span>
                </p>
              </div>

              <span aria-hidden className="hidden items-center lg:flex">
                <span
                  data-fuel-line
                  className={cn(
                    "block h-px w-(--line-w) bg-nitro/60",
                    isLeft ? "origin-left" : "origin-right",
                  )}
                />
                <span
                  data-fuel-dot
                  className={cn(
                    "size-3 rounded-full bg-nitro shadow-[0_0_14px_var(--color-nitro)]",
                    isLeft ? "-ml-1" : "-mr-1",
                  )}
                />
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
