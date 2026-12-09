import type { Variants } from "framer-motion";
// If you use the newer package: import type { Variants } from "motion/react";

/* ------------------------------------------------------------------ */
/* TOKENS: change these once and the whole site changes feel.          */
/* ------------------------------------------------------------------ */

export const EASE = [0.22, 1, 0.36, 1] as const; // smooth ease-out
export const DURATION = { fast: 0.3, base: 0.6, slow: 0.8 } as const;
export const DISTANCE = { sm: 12, md: 24, lg: 40 } as const;
export const STAGGER = { tight: 0.06, base: 0.1, loose: 0.15 } as const;

// When a scroll reveal fires: once only, after 25% of the element is visible.
export const VIEWPORT = { once: true, amount: 0.25 } as const;

/* ------------------------------------------------------------------ */
/* VARIANT FACTORIES                                                   */
/* ------------------------------------------------------------------ */

// Direction = the direction the element TRAVELS while appearing.
// "up" means it starts lower and moves up (the usual choice).
export type Direction = "up" | "down" | "left" | "right" | "none";

const startOffset = (direction: Direction, distance: number) => {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    default:
      return {};
  }
};

export const reveal = (
  direction: Direction = "up",
  distance: number = DISTANCE.md,
  delay = 0,
  duration: number = DURATION.base,
): Variants => ({
  hidden: { opacity: 0, ...startOffset(direction, distance) },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration, ease: EASE, delay },
  },
});

export const scaleIn = (from = 0.9, delay = 0): Variants => ({
  hidden: { opacity: 0, scale: from },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.slow, ease: EASE, delay },
  },
});

// Parent that staggers its children.
export const stagger = (
  staggerChildren: number = STAGGER.base,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/* ------------------------------------------------------------------ */
/* HOVER PRESETS (Tailwind class strings; keep this file in Tailwind's */
/* content paths so the classes are detected).                         */
/* ------------------------------------------------------------------ */

export const HOVER = {
  // Informational cards: border warms up, no lift
  border:
    "transition-colors duration-300 hover:border-[#C9870A]/50 motion-reduce:transition-none",
  // Put on an image inside an `overflow-hidden group` wrapper
  imageZoom:
    "transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100",
  // Put on an icon circle inside a `group`
  iconPop:
    "transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100",
  // Arrow in "Learn more →": wrap the arrow in an inline-block span
  arrowNudge:
    "inline-block transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0",
} as const;