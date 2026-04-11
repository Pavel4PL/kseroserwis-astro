import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Animation variant: "up" (slide up + fade), "scale" (zoom in + fade), "fade" (fade only) */
  variant?: "up" | "scale" | "fade" | "left" | "right";
  /** Delay before animation starts (seconds) */
  delay?: number;
  /** Duration of the animation (seconds) */
  duration?: number;
  /** How much of the element must be visible to trigger (0–1) */
  threshold?: number;
  /** Whether to animate only once or every time it enters viewport */
  once?: boolean;
  /** Additional CSS class names */
  className?: string;
}

const variants = {
  up: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92, y: 24 },
    visible: { opacity: 1, scale: 1, y: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  left: {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
  },
};

/**
 * Reveal — Dreelio-style scroll-reveal wrapper using Framer Motion.
 *
 * Usage in Astro:
 *   <Reveal client:visible variant="up" delay={0.1}>
 *     <h2>Your heading</h2>
 *   </Reveal>
 */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 0.7,
  threshold = 0.15,
  once = true,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once,
    amount: threshold,
  });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants[variant]}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Framer's expo-out easing
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
