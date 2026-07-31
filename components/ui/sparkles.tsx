"use client";

import { motion, AnimatePresence } from "motion/react";
import { HiSparkles } from "react-icons/hi2";

export interface SparklePoint {
  id: string;
  x: number;
  y: number;
}

interface SparklesProps {
  points: SparklePoint[];
  onComplete?: (id: string) => void;
}

/**
 * Renders a transient sparkle at each point in `points`, then calls
 * onComplete so the caller can prune it from state. Positions are absolute
 * pixel coordinates relative to the nearest positioned ancestor.
 */
export function Sparkles({ points, onComplete }: SparklesProps) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <AnimatePresence>
        {points.map((point) => (
          <motion.div
            key={point.id}
            className="absolute text-bloom"
            style={{ left: point.x, top: point.y }}
            initial={{ opacity: 0, scale: 0, rotate: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0.8], rotate: 90 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            onAnimationComplete={() => onComplete?.(point.id)}
          >
            <HiSparkles size={22} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
