import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { duration, ease, REPLAY, responsiveMotion, SCRUB, stagger } from "@/lib/motion";

export function useGalleryScroll(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () =>
      responsiveMotion(scope.current, ({ desktop }) => {
        const section = scope.current;
        if (!section) return;

        gsap.from("[data-gallery-line]", {
          yPercent: 105,
          duration: duration.reveal,
          stagger: stagger.lines,
          ease: ease.reveal,
          scrollTrigger: { trigger: section, start: "top 70%", toggleActions: REPLAY },
        });
        gsap.from("[data-gallery-intro]", {
          y: 20,
          autoAlpha: 0,
          duration: duration.fade,
          ease: ease.fade,
          scrollTrigger: { trigger: section, start: "top 60%", toggleActions: REPLAY },
        });

        if (!desktop) {
          // mobile keeps native swipe; cards just rise in
          gsap.from("[data-gallery-card]", {
            y: 60,
            autoAlpha: 0,
            duration: duration.reveal,
            ease: ease.enter,
            stagger: 0.08,
            scrollTrigger: { trigger: "[data-gallery-track]", start: "top 85%", toggleActions: REPLAY },
          });
          return;
        }

        const viewport = section.querySelector<HTMLElement>("[data-gallery-viewport]");
        const track = section.querySelector<HTMLElement>("[data-gallery-track]");
        if (!viewport || !track) return;

        // the timeline moves the track instead of native overflow scroll
        gsap.set(viewport, { overflow: "visible" });

        const distance = () =>
          Math.max(0, track.offsetWidth - document.documentElement.clientWidth);

        const scroll = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: SCRUB,
            invalidateOnRefresh: true,
          },
        });

        gsap.fromTo(
          "[data-gallery-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );

        gsap.utils.toArray<HTMLElement>("[data-gallery-card]").forEach((card) => {
          ScrollTrigger.create({
            trigger: card,
            containerAnimation: scroll,
            start: "left 68%",
            end: "right 32%",
            toggleClass: "is-active",
          });
        });
      }),
    { scope },
  );
}
