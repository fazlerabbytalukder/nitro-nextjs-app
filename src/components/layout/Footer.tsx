"use client";

import { useRef } from "react";
import type { Flavour } from "@/types";
import { copyrightYear, legalCopy, navLinks, socialLinks } from "@/data/site";
import { useFooterReveal } from "@/animations/useFooterReveal";
import Logo from "@/components/ui/Logo";
import SocialIcons from "@/components/ui/SocialIcons";

type FooterProps = {
  flavours: Flavour[];
};

const headingClass = "mb-4 text-xs uppercase tracking-[0.3em] text-white/40";
const linkClass = "text-sm text-white/80 transition-colors hover:text-nitro md:text-base";

export default function Footer({ flavours }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  useFooterReveal(footerRef);

  return (
    <footer ref={footerRef} className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div className="frame grid gap-10 pb-12 pt-16 sm:grid-cols-2 md:pt-20 lg:grid-cols-[1.6fr_1fr_1fr_auto] lg:gap-16">
        <div data-footer-col>
          <Logo />
          <p className="mt-4 max-w-xs text-sm uppercase leading-[1.5] text-white/60">
            Five flavours. One full charge.
          </p>
        </div>

        <nav data-footer-col aria-label="Footer">
          <h3 className={headingClass}>Explore</h3>
          <ul className="grid gap-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div data-footer-col>
          <h3 className={headingClass}>Flavours</h3>
          <ul className="grid gap-2">
            {flavours.map((flavour) => (
              <li key={flavour.id}>
                <a href="#lineup" className={linkClass}>
                  {flavour.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-footer-col>
          <h3 className={headingClass}>Follow</h3>
          <SocialIcons links={socialLinks} className="flex-wrap" />
        </div>
      </div>

      <div className="frame flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/40 md:flex-row md:justify-between">
        <p>© {copyrightYear} Nitro Energy. All rights reserved.</p>
        <p>{legalCopy}</p>
      </div>

      <p
        aria-hidden
        data-footer-word
        className="text-outline -mb-[7vw] select-none whitespace-nowrap text-center font-display text-[33vw] font-black italic leading-[0.8] tracking-[0.01em]"
      >
        NITRO
      </p>
    </footer>
  );
}
