import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, ease, REPLAY, responsiveMotion, stagger } from "@/lib/motion";

// bookend of the hero: same letter rise, then the lineup fans out
export function useCtaReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () =>
      responsiveMotion(scope.current, () => {
        gsap
          .timeline({
            defaults: { ease: ease.intro },
            scrollTrigger: {
              trigger: scope.current,
              start: "top 55%",
              toggleActions: REPLAY,
            },
          })
          .from("[data-cta-letter]", {
            yPercent: 110,
            duration: duration.intro,
            stagger: stagger.letters,
          })
          .from(
            "[data-cta-can]",
            {
              rotation: 0,
              y: 120,
              autoAlpha: 0,
              duration: duration.intro,
              stagger: { each: 0.08, from: "center" },
            },
            0.25,
          )
          .from(
            "[data-cta-fade]",
            { y: 24, autoAlpha: 0, duration: duration.reveal, stagger: 0.1 },
            "-=0.9",
          );
      }),
    { scope },
  );
}
