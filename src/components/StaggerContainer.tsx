import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface StaggerContainerProps {
  children: ReactNode;
  /** Delay between each child animation (seconds) */
  staggerDelay?: number;
  /** Duration for each child animation (seconds) */
  duration?: number;
  /** How much of the container must be visible to trigger */
  threshold?: number;
  /** Additional CSS class names */
  className?: string;
}

const containerVariants = {
  hidden: {},
  visible: (staggerDelay: number) => ({
    transition: {
      staggerChildren: staggerDelay,
    },
  }),
};

const childVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (duration: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

/**
 * StaggerContainer — Animates children sequentially as they scroll into view.
 * Wrap each direct child in <StaggerItem> for the stagger effect.
 *
 * Usage in Astro:
 *   <StaggerContainer client:visible staggerDelay={0.08} className="grid grid-cols-3 gap-6">
 *     <StaggerItem><Card /></StaggerItem>
 *     <StaggerItem><Card /></StaggerItem>
 *     <StaggerItem><Card /></StaggerItem>
 *   </StaggerContainer>
 */
export function StaggerContainer({
  children,
  staggerDelay = 0.08,
  duration = 0.5,
  threshold = 0.1,
  className = "",
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: threshold });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={staggerDelay}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  duration = 0.5,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
}) {
  return (
    <motion.div custom={duration} variants={childVariants} className={className}>
      {children}
    </motion.div>
  );
}

export default StaggerContainer;
