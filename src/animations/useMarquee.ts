import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ease, responsiveMotion } from "@/lib/motion";

export function useMarquee(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () =>
      responsiveMotion(scope.current, () => {
        const tracks = gsap.utils.toArray<HTMLElement>("[data-marquee-track]");

        // each track holds two identical copies, so -50% loops seamlessly
        const loops = tracks.map((track) => {
          const reverse = track.dataset.reverse === "true";
          return gsap.fromTo(
            track,
            { xPercent: reverse ? -50 : 0 },
            { xPercent: reverse ? 0 : -50, duration: 30, ease: "none", repeat: -1 },
          );
        });

        // bands straighten into their tilt as they cross the viewport
        gsap.from("[data-marquee-band]", {
          rotation: 0,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top bottom",
            end: "center center",
            scrub: true,
          },
        });

        // scroll speed kicks the loop, then it eases back to cruising
        let boost: gsap.core.Timeline | undefined;
        ScrollTrigger.create({
          trigger: scope.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const speed = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 350);
            boost?.kill();
            boost = gsap
              .timeline()
              .to(loops, { timeScale: speed, duration: 0.2 })
              .to(loops, { timeScale: 1, duration: 1.4, ease: ease.fade });
          },
        });

        return () => boost?.kill();
      }),
    { scope },
  );
}
