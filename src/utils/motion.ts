import type { Variants } from "framer-motion";

export type MotionDirection = "left" | "right" | "up" | "down" | "";
export type MotionTransitionType = "spring" | "tween";

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const viewportConfig = {
  once: false,
  amount: 0.08,
} as const;

export const navVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -16,
    transition: {
      type: "tween",
      duration: 0.4,
      ease: SMOOTH_EASE,
    },
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
      duration: 0.55,
      delay: 0.08,
      ease: SMOOTH_EASE,
    },
  },
};

export const slideIn = (
  direction: MotionDirection,
  _type: MotionTransitionType = "tween",
  delay = 0,
  duration = 0.65
): Variants => ({
  hidden: {
    x: direction === "left" ? -36 : direction === "right" ? 36 : 0,
    y: direction === "up" ? 28 : direction === "down" ? -28 : 0,
    opacity: 0,
    transition: {
      type: "tween",
      duration: 0.45,
      ease: SMOOTH_EASE,
    },
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type: "tween",
      delay: Math.min(delay, 0.35),
      duration: Math.min(duration, 0.75),
      ease: SMOOTH_EASE,
    },
  },
});

export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0.04): Variants => ({
  hidden: {
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
  show: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const textVariant = (delay = 0.06): Variants => ({
  hidden: {
    y: 20,
    opacity: 0,
    transition: {
      type: "tween",
      duration: 0.42,
      ease: SMOOTH_EASE,
    },
  },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: "tween",
      duration: 0.65,
      delay: Math.min(delay, 0.35),
      ease: SMOOTH_EASE,
    },
  },
});

export const fadeIn = (
  direction: MotionDirection,
  _type: MotionTransitionType = "tween",
  delay = 0,
  duration = 0.65
): Variants => ({
  hidden: {
    x: direction === "left" ? 28 : direction === "right" ? -28 : 0,
    y: direction === "up" ? 24 : direction === "down" ? -24 : 0,
    opacity: 0,
    transition: {
      type: "tween",
      duration: 0.45,
      ease: SMOOTH_EASE,
    },
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type: "tween",
      delay: Math.min(delay, 0.35),
      duration: Math.min(duration, 0.75),
      ease: SMOOTH_EASE,
    },
  },
});

export const zoomIn = (delay = 0, duration = 0.6): Variants => ({
  hidden: {
    scale: 0.95,
    opacity: 0,
    transition: {
      type: "tween",
      duration: 0.42,
      ease: SMOOTH_EASE,
    },
  },
  show: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "tween",
      delay: Math.min(delay, 0.3),
      duration: Math.min(duration, 0.7),
      ease: SMOOTH_EASE,
    },
  },
});
