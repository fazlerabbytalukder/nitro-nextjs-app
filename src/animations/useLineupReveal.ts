import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, ease, REPLAY, responsiveMotion, stagger } from "@/lib/motion";

export function useLineupReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () =>
      responsiveMotion(scope.current, () => {
        gsap.from("[data-lineup-can]", {
          y: 80,
          autoAlpha: 0,
          duration: duration.reveal,
          ease: ease.enter,
          stagger: { each: stagger.items, from: "center" },
          scrollTrigger: {
            trigger: scope.current,
            start: "top 45%",
            toggleActions: REPLAY,
          },
        });

        gsap.from("[data-lineup-info]", {
          y: 20,
          autoAlpha: 0,
          duration: duration.fade,
          ease: ease.fade,
          stagger: { each: 0.08, from: "center" },
          scrollTrigger: {
            trigger: scope.current,
            start: "top 35%",
            toggleActions: REPLAY,
          },
        });
      }),
    { scope },
  );
}
