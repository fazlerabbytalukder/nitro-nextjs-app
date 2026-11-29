"use client";

import { useRef } from "react";
import type { Flavour } from "@/types";
import { ctaCopy } from "@/data/site";
import { f, fMin, fy, vars } from "@/lib/frame";
import { useCtaReveal } from "@/animations/useCtaReveal";
import Button from "@/components/ui/Button";
import CanImage from "@/components/ui/CanImage";
import NewsletterForm from "@/components/ui/NewsletterForm";

const HEADLINE = "Get charged";
const FAN_STEP = 13; // degrees between neighbouring cans

type FinalCtaProps = {
  flavours: Flavour[];
  featuredId: string;
};

export default function FinalCta({ flavours, featuredId }: FinalCtaProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useCtaReveal(sectionRef);

  const featuredIndex = Math.max(
    0,
    flavours.findIndex((flavour) => flavour.id === featuredId),
  );
  const letters = HEADLINE.toUpperCase().split("");

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="cta-title"
      className="bg-spotlight h-frame relative overflow-hidden"
      style={vars({
        "--eyebrow-y": fy(160),
        "--word-y": fy(330),
        "--word-size": f(250),
        "--fan-y": fy(370),
        "--can-w": f(165),
        "--row-y": fy(950),
        "--copy-w": f(430),
        "--form-w": f(520),
        "--copy-size": fMin(16, 13),
      })}
    >
      <p
        data-cta-fade
        className="pt-10 text-center text-xs uppercase tracking-[0.35em] text-white/50 md:pt-16 lg:absolute lg:inset-x-0 lg:top-(--eyebrow-y) lg:p-0 lg:text-sm"
      >
        Ready when you are
      </p>

      <h2
        id="cta-title"
        aria-label={HEADLINE}
        className="mt-4 overflow-hidden whitespace-nowrap py-[0.04em] text-center font-display text-[14vw] font-black italic leading-[0.85] tracking-[-0.03em] lg:absolute lg:inset-x-0 lg:top-(--word-y) lg:mt-0 lg:-translate-y-1/2 lg:text-(length:--word-size)"
      >
        {letters.map((letter, index) => (
          <span
            key={index}
            aria-hidden
            data-cta-letter
            className="text-nitro-gradient inline-block bg-size-[500%_100%] pr-[0.03em]"
            style={{ backgroundPositionX: `${(index / (letters.length - 1)) * 100}%` }}
          >
            {letter === " " ? " " : letter}
          </span>
        ))}
      </h2>

      {/* all cans share one pivot far below, so rotating them fans them out */}
      <div className="relative mx-auto -mt-[4vw] mb-[22vw] aspect-11/29 w-[24vw] md:w-[16vw] lg:absolute lg:left-1/2 lg:top-(--fan-y) lg:m-0 lg:w-(--can-w) lg:-translate-x-1/2">
        {flavours.map((flavour, index) => {
          const offset = index - featuredIndex;

          return (
            <div
              key={flavour.id}
              data-cta-can
              className="absolute inset-0"
              style={{
                transform: `rotate(${offset * FAN_STEP}deg)`,
                transformOrigin: "50% 250%",
                zIndex: 10 - Math.abs(offset),
              }}
            >
              <CanImage
                flavour={flavour}
                sizes="(min-width: 1024px) 9vw, 24vw"
                className="[filter:drop-shadow(0_24px_30px_rgb(0_0_0/0.65))]"
              />
            </div>
          );
        })}
      </div>

      <div className="frame relative grid gap-8 pb-16 md:grid-cols-2 md:items-start lg:absolute lg:inset-x-0 lg:top-(--row-y) lg:grid-cols-[1fr_auto_1fr] lg:-translate-y-1/2 lg:pb-0">
        <p
          data-cta-fade
          className="text-sm uppercase leading-[1.5] text-white md:max-w-md lg:max-w-(--copy-w) lg:text-(length:--copy-size)"
        >
          {ctaCopy}
        </p>

        <div data-cta-fade className="lg:w-(--form-w)">
          <NewsletterForm />
        </div>

        <div data-cta-fade className="flex md:col-span-2 lg:col-span-1 lg:justify-end">
          <Button href="#lineup" variant="light" className="w-full md:w-auto">
            Shop the lineup
          </Button>
        </div>
      </div>
    </section>
  );
}
