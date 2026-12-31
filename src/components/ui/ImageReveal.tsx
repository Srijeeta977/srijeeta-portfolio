import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/** Smooth image reveal: the frame wipes open and the picture settles from a slight zoom. Static for reduced motion. */
export function ImageReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(14% 14% 14% 14% round 2rem)", opacity: 0, scale: 0.96 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0rem)", opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
