import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, ease, REPLAY, responsiveMotion } from "@/lib/motion";

export function useFooterReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () =>
      responsiveMotion(scope.current, () => {
        gsap.from("[data-footer-col]", {
          y: 30,
          autoAlpha: 0,
          duration: duration.fade,
          ease: ease.fade,
          stagger: 0.08,
          scrollTrigger: { trigger: scope.current, start: "top 85%", toggleActions: REPLAY },
        });

        // the outline word rises up from under the page as you reach the end
        gsap.from("[data-footer-word]", {
          yPercent: 45,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }),
    { scope },
  );
}
