"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { FaMoon } from "react-icons/fa";
import { GiLanternFlame } from "react-icons/gi";
import { theme } from "@/lib/theme";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

interface Star {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
}

const CLOSING_LINES = [
  "Happy Girlfriend Day ❤️",
  "Thank you for coming back into my life.",
  "Thank you for becoming my best friend before becoming my forever.",
  "Thank you for choosing me every single day.",
  "I love you more than words could ever describe.",
];

export function Ending() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const stars = useMemo<Star[]>(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 70,
        size: 1 + Math.random() * 2,
        delay: Math.random() * 4,
      })),
    []
  );

  const lanterns = useMemo(() => Array.from({ length: 6 }, (_, i) => i), []);

  return (
    <section
      id="ending"
      aria-label="Closing message"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#1B0F2E] py-24 text-white"
    >
      {/* Stars */}
      <div aria-hidden className="absolute inset-0">
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
            }}
            animate={prefersReducedMotion ? undefined : { opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 3 + star.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Moon */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="absolute right-10 top-16 sm:right-20 sm:top-20"
        aria-hidden
      >
        <div className="absolute inset-0 rounded-full bg-bloom-soft/30 blur-2xl" />
        <FaMoon className="relative text-bloom-soft" size={56} />
      </motion.div>

      {/* Lanterns */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {lanterns.map((i) => (
          <motion.div
            key={i}
            className="absolute text-primary/70"
            style={{ left: `${10 + i * 15}%`, bottom: "-10%" }}
            animate={
              prefersReducedMotion
                ? undefined
                : { y: ["0%", "-140vh"], x: [0, 8, -8, 0] }
            }
            transition={{
              duration: 16 + i * 2,
              delay: i * 1.5,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <GiLanternFlame size={26 + (i % 3) * 6} />
          </motion.div>
        ))}
      </div>

      {/* Closing text */}
      <div className="section-container relative z-10 flex flex-col items-center gap-4 text-center">
        {CLOSING_LINES.map((line, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: index * 0.35 }}
            className={
              index === 0
                ? "font-display text-4xl font-bold sm:text-5xl"
                : "max-w-lg font-serifAlt text-lg italic text-white/80 sm:text-xl"
            }
          >
            {line}
          </motion.p>
        ))}

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-8 font-hand text-3xl text-primary-light sm:text-4xl"
        >
          Forever yours — for {theme.name.her}
        </motion.p>
      </div>
    </section>
  );
}
