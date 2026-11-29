"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Flavour, GalleryItem } from "@/types";
import { galleryItems } from "@/data/site";
import { cn } from "@/lib/utils";
import { f, fMin, vars } from "@/lib/frame";
import { useGalleryScroll } from "@/animations/useGalleryScroll";
import CanImage from "@/components/ui/CanImage";

type GalleryProps = {
  flavours: Flavour[];
};

const pad = (n: number) => String(n).padStart(2, "0");

const widthByKind: Record<GalleryItem["kind"], string> = {
  photo: "w-[82vw] md:w-[46vw] lg:w-(--photo-w)",
  flavour: "w-[64vw] md:w-[34vw] lg:w-(--flavour-w)",
  quote: "w-[82vw] md:w-[42vw] lg:w-(--quote-w)",
};


function Card({ item, index, flavours }: { item: GalleryItem; index: number; flavours: Flavour[] }) {
  if (item.kind === "photo") {
    return (
      <>
        <div
          className="absolute inset-0"
          style={{ transform: `scale(${item.zoom ?? 1})`, transformOrigin: item.focus }}
        >
          <Image
            src="/images/athlete.jpg"
            alt={`${item.title}: footballer on the pitch`}
            fill
            sizes="(min-width: 1024px) 34vw, (min-width: 768px) 46vw, 82vw"
            className={cn(
              "object-cover transition-[filter,scale] duration-700 ease-out lg:grayscale lg:group-hover:grayscale-0",
              "lg:group-[.is-active]:grayscale-0 lg:group-[.is-active]:scale-105",
            )}
            style={{ objectPosition: item.focus }}
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 lg:p-(--card-pad)">
          <p className="font-display text-3xl font-black uppercase italic tracking-[-0.02em] lg:text-(length:--card-title)">
            {item.title}
          </p>
          <p className="mt-1 text-sm text-white/70">{item.caption}</p>
        </div>
        <span className="absolute left-6 top-5 text-xs tracking-[0.3em] text-white/60 lg:left-(--card-pad)">
          {pad(index + 1)}
        </span>
      </>
    );
  }

  if (item.kind === "quote") {
    return (
      <div className="flex h-full flex-col justify-between bg-nitro p-6 text-ink lg:p-(--card-pad)">
        <span className="text-xs tracking-[0.3em] text-ink/60">{pad(index + 1)}</span>
        <div>
          <p className="font-display text-5xl font-black uppercase italic leading-[0.9] tracking-[-0.03em] lg:text-(length:--quote-size)">
            {item.title}
          </p>
          <p className="mt-4 max-w-xs text-sm font-medium">{item.caption}</p>
        </div>
        <a
          href="#"
          className="self-start border-b-2 border-ink pb-1 text-sm font-semibold uppercase tracking-[0.15em] transition-opacity hover:opacity-60"
        >
          Follow @nitro →
        </a>
      </div>
    );
  }

  const flavour = flavours.find((entry) => entry.id === item.flavourId);
  if (!flavour) return null;

  return (
    <div className="relative flex h-full flex-col items-center justify-between bg-[#0d0d0d] p-6 lg:p-(--card-pad)">
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 opacity-70 transition-opacity duration-700 lg:opacity-30 lg:group-hover:opacity-80",
          "lg:group-[.is-active]:opacity-80",
        )}
        style={{
          background: `radial-gradient(circle at 50% 42%, ${flavour.color} 0%, transparent 62%)`,
        }}
      />
      <span className="relative self-start text-xs tracking-[0.3em] text-white/60">
        {pad(index + 1)}
      </span>
      <div
        className={cn(
          "relative aspect-11/29 w-[40%] transition-transform duration-700 ease-out",
          "lg:group-hover:-rotate-6 lg:group-[.is-active]:-translate-y-[3%] lg:group-[.is-active]:-rotate-6",
        )}
      >
        <CanImage flavour={flavour} sizes="(min-width: 1024px) 10vw, 26vw" />
      </div>
      <div className="relative w-full text-center leading-[1.5]">
        <p className="font-display text-xl font-black uppercase italic tracking-[-0.02em] lg:text-(length:--flavour-name)">
          {flavour.name}
        </p>
        <p className="text-xs text-white/58">
          {flavour.tagline} · {flavour.price.toFixed(2)} $
        </p>
      </div>
    </div>
  );
}

export default function Gallery({ flavours }: GalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useGalleryScroll(sectionRef);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-ink pb-6 pt-12 md:pb-10 md:pt-20 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:pb-0 lg:pt-(--nav-pad)"
      style={vars({
        "--title-size": f(110),
        "--nav-pad": fMin(108, 72),
        "--track-gap": f(44),
        "--card-h": f(480),
        "--card-gap": f(28),
        "--card-r": f(32),
        "--card-pad": f(32),
        "--photo-w": f(640),
        "--flavour-w": f(420),
        "--quote-w": f(520),
        "--card-title": fMin(44, 26),
        "--quote-size": fMin(72, 40),
        "--flavour-name": fMin(26, 18),
      })}
    >
      <header className="frame flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-[15vw] font-black uppercase italic leading-[0.9] tracking-[-0.03em] md:text-[9vw] lg:text-(length:--title-size)">
          {["Made for", "motion"].map((line, index) => (
            <span key={line} className="block overflow-hidden pr-[0.08em]">
              <span data-gallery-line className={cn("block", index === 1 && "text-nitro")}>
                {line}
              </span>
            </span>
          ))}
        </h2>

        <div data-gallery-intro className="max-w-sm md:text-right">
          <p className="text-sm uppercase leading-[1.5] text-white/70">
            Real sessions, real sweat. Every flavour earns its place on the pitch.
          </p>
          <div aria-hidden className="mt-5 hidden items-center gap-4 text-xs tracking-[0.3em] text-white/50 lg:flex lg:justify-end">
            <span>01</span>
            <span className="relative h-px w-40 bg-white/20">
              <span data-gallery-progress className="absolute inset-0 origin-left scale-x-0 bg-nitro" />
            </span>
            <span>{pad(galleryItems.length)}</span>
          </div>
        </div>
      </header>

      <div
        data-gallery-viewport
        className="no-scrollbar mt-10 snap-x snap-mandatory overflow-x-auto lg:mt-(--track-gap)"
      >
        <ul
          data-gallery-track
          className="flex w-max gap-4 px-5 md:px-8 lg:gap-(--card-gap) lg:px-(--pad)"
          style={vars({ "--pad": f(88) })}
        >
          {galleryItems.map((item, index) => (
            <li
              key={index}
              data-gallery-card
              className={cn(
                "group relative h-[112vw] max-h-[560px] shrink-0 snap-start overflow-hidden rounded-3xl md:h-[60vw] lg:h-(--card-h) lg:max-h-none lg:rounded-(--card-r)",
                widthByKind[item.kind],
              )}
            >
              <Card item={item} index={index} flavours={flavours} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
