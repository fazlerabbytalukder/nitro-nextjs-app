import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, ease, responsiveMotion, stagger } from "@/lib/motion";

export function useHeroIntro(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () =>
      responsiveMotion(scope.current, () => {
        gsap
          .timeline({ defaults: { ease: ease.intro } })
          .from("[data-hero-letter]", {
            yPercent: 110,
            duration: duration.intro,
            stagger: stagger.letters,
          })
          .from(
            "[data-hero-fade]",
            { y: 24, autoAlpha: 0, duration: duration.reveal, stagger: 0.1 },
            "-=0.7",
          );
      }),
    { scope },
  );
}
