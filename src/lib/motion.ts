import { gsap } from "@/lib/gsap";

// one motion vocabulary for the whole page
export const ease = {
  intro: "expo.out", // big entrances (hero letters, cta fan)
  reveal: "power4.out", // masked text lines
  enter: "power3.out", // objects rising into place
  fade: "power2.out", // small supporting copy
  travel: "power1.inOut", // scrubbed movement
} as const;

export const duration = {
  intro: 1.2,
  reveal: 1,
  fade: 0.8,
} as const;

export const stagger = {
  letters: 0.06,
  lines: 0.08,
  items: 0.12,
} as const;

export const SCRUB = 0.6;
export const REPLAY = "play none none reverse";

const DESKTOP = "(min-width: 64rem)";
const MOTION_OK = "(prefers-reduced-motion: no-preference)";

type MotionContext = { desktop: boolean };

/**
 * Runs `setup` only when the user allows motion, and re-runs it when the
 * desktop breakpoint changes. Return the result from a useGSAP callback.
 */
export function responsiveMotion(
  scope: Element | null,
  setup: (context: MotionContext) => void | (() => void),
) {
  const mm = gsap.matchMedia();

  mm.add(
    { desktop: DESKTOP, motionOk: MOTION_OK },
    (context) => {
      const { desktop, motionOk } = context.conditions as {
        desktop: boolean;
        motionOk: boolean;
      };
      if (!motionOk) return;
      return setup({ desktop });
    },
    scope ?? undefined,
  );

  return () => mm.revert();
}

/** Tweens a number shown in `el` from 0 up to its data-value. */
export function countUp(el: HTMLElement, vars: gsap.TweenVars = {}) {
  const target = Number(el.dataset.value ?? 0);
  const counter = { value: 0 };

  return gsap.to(counter, {
    value: target,
    duration: duration.reveal,
    ease: ease.fade,
    ...vars,
    onUpdate: () => {
      el.textContent = String(Math.round(counter.value));
    },
  });
}
