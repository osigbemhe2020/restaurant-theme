"use client";

import { MotionConfig, motion } from "framer-motion";
import {
  DISTANCE,
  STAGGER,
  VIEWPORT,
  reveal,
  scaleIn,
  stagger,
  type Direction,
} from "./motion";

import type { Variants } from "framer-motion";

/* ------------------------------------------------------------------ */
/* MotionProvider: wrap the app ONCE in app/layout.tsx.                */
/* Users with "reduce motion" get fades only, with no movement.        */
/* ------------------------------------------------------------------ */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type BaseProps = {
  children: React.ReactNode;
  className?: string;
};

/* ------------------------------------------------------------------ */
/* Reveal: one element, its own scroll trigger.                        */
/* Use for headings, single blocks, and cards in a grid.               */
/*   <Reveal>...</Reveal>                                                */
/*   <Reveal direction="right" delay={0.12}>...</Reveal>                 */
/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  className,
  direction = "up",
  distance = DISTANCE.md,
  delay = 0,
  scale,
}: BaseProps & {
  direction?: Direction;
  distance?: number;
  delay?: number;
  /** Set (e.g. 0.9) to pop in by scale instead of sliding. */
  scale?: number;
}) {
  const variants: Variants = scale ? scaleIn(scale, delay) : reveal(direction, distance, delay);

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* RevealGroup + RevealItem: ONE trigger for a group; children stagger */
/* off it. Use when the group is small enough to fit on screen         */
/* together (a heading + paragraph + button, a stats row).             */
/*   <RevealGroup>                                                     */
/*     <RevealItem>...</RevealItem>                                      */
/*     <RevealItem>...</RevealItem>                                      */
/*   </RevealGroup>                                                    */
/* ------------------------------------------------------------------ */
export function RevealGroup({
  children,
  className,
  gap = STAGGER.base,
  delay = 0,
  amount = 0.3,
}: BaseProps & { gap?: number; delay?: number; amount?: number }) {
  return (
    <motion.div
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  direction = "up",
  distance = DISTANCE.md,
}: BaseProps & { direction?: Direction; distance?: number }) {
  const variants: Variants = reveal(direction, distance);

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
