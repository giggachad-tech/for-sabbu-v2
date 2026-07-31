"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { FaHeart } from "react-icons/fa";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

interface FloatingHeartsProps {
  count?: number;
  className?: string;
}

interface HeartConfig {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export function FloatingHearts({ count = 14, className }: FloatingHeartsProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const hearts = useMemo<HeartConfig[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 12 + Math.random() * 22,
        duration: 10 + Math.random() * 10,
        delay: Math.random() * 8,
        opacity: 0.15 + Math.random() * 0.35,
      })),
    [count]
  );

  // Under reduced motion, render a few static hearts instead of an
  // animated field — keeps the ambience without the movement.
  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
      >
        {hearts.slice(0, 6).map((heart) => (
          <FaHeart
            key={heart.id}
            className="absolute text-primary"
            style={{
              left: `${heart.left}%`,
              top: `${20 + (heart.id * 11) % 60}%`,
              fontSize: heart.size,
              opacity: heart.opacity,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
    >
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-primary"
          style={{ left: `${heart.left}%`, bottom: "-5%", opacity: heart.opacity }}
          animate={{
            y: ["0%", "-120vh"],
            x: [0, 10, -10, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <FaHeart style={{ fontSize: heart.size }} />
        </motion.div>
      ))}
    </div>
  );
}
