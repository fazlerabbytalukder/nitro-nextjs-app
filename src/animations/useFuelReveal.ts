import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  countUp,
  duration,
  ease,
  REPLAY,
  responsiveMotion,
  SCRUB,
  stagger,
} from "@/lib/motion";
import { LABEL_X } from "@/components/journey/CanSlot";

const pct = (value: number) => `${value * 100}%`;

export function useFuelReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () =>
      responsiveMotion(scope.current, ({ desktop }) => {
        const section = scope.current;
        if (!section) return;

        const items = gsap.utils.toArray<HTMLElement>("[data-fuel-item]");
        const part = (item: HTMLElement, selector: string) =>
          item.querySelectorAll<HTMLElement>(selector);

        if (!desktop) {
          gsap.from("[data-fuel-can]", {
            y: 60,
            autoAlpha: 0,
            duration: duration.reveal,
            ease: ease.enter,
            scrollTrigger: {
              trigger: "[data-fuel-can]",
              start: "top 80%",
              toggleActions: REPLAY,
            },
          });

          items.forEach((item) => {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: item, start: "top 88%", toggleActions: REPLAY },
            });
            tl.from(part(item, "[data-fuel-reveal]"), {
              yPercent: 105,
              duration: duration.reveal,
              stagger: stagger.lines,
              ease: ease.reveal,
            });
            part(item, "[data-fuel-count]").forEach((el) => tl.add(countUp(el), 0));
          });
          return;
        }

        // desktop: pin the frame and let scroll drive the whole reveal
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "center center",
            end: "+=140%",
            pin: true,
            scrub: SCRUB,
            invalidateOnRefresh: true,
          },
        });

        tl.from("[data-fuel-word]", { scale: 1.3, autoAlpha: 0, duration: 1, ease: ease.fade }, 0)
          .from("[data-fuel-can]", { yPercent: 10, scale: 0.88, duration: 1, ease: ease.fade }, 0);

        // the label slides inside the mask, so the can appears to spin
        const label = section.querySelector<HTMLElement>("[data-can-label]");
        if (label) {
          tl.fromTo(
            label,
            { left: pct(LABEL_X.hero) },
            { left: pct(LABEL_X.story), duration: 4.2, ease: ease.travel },
            0,
          );
        }

        items.forEach((item, index) => {
          const at = 0.7 + index * 0.85;

          tl.from(part(item, "[data-fuel-line]"), { scaleX: 0, duration: 0.5 }, at)
            .from(part(item, "[data-fuel-dot]"), { scale: 0, duration: 0.2 }, at + 0.4)
            .from(
              part(item, "[data-fuel-reveal]"),
              { yPercent: 105, duration: 0.5, stagger: 0.06, ease: ease.reveal },
              at + 0.15,
            );

          part(item, "[data-fuel-count]").forEach((el) =>
            tl.add(countUp(el, { duration: 0.6, ease: "none" }), at + 0.15),
          );
        });

        // hold the finished state for a beat before the pin releases
        tl.to({}, { duration: 0.6 });
      }),
    { scope },
  );
}
