import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, ease, REPLAY, responsiveMotion, stagger } from "@/lib/motion";

export function useStoryReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () =>
      responsiveMotion(scope.current, () => {
        gsap.from("[data-story-line]", {
          yPercent: 105,
          duration: duration.reveal,
          stagger: stagger.lines,
          ease: ease.reveal,
          scrollTrigger: {
            trigger: "[data-story-text]",
            start: "top 75%",
            toggleActions: REPLAY,
          },
        });
      }),
    { scope },
  );
}
