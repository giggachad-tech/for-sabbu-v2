"use client";

import { motion } from "motion/react";
import { useLoveCounter } from "@/hooks/use-love-counter";
import { SectionHeading } from "@/components/ui/section-heading";

const UNITS: { key: keyof NonNullable<ReturnType<typeof useLoveCounter>>; label: string }[] = [
  { key: "years", label: "Years" },
  { key: "months", label: "Months" },
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

export function LoveCounter() {
  const duration = useLoveCounter();

  return (
    <section
      id="counter"
      aria-label="Time together"
      className="relative bg-background py-24 sm:py-32"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Since March 28, 2026"
          title="Every second, counted"
          className="mb-14"
        />

        <div
          className="mx-auto grid max-w-4xl grid-cols-3 gap-4 sm:grid-cols-6 sm:gap-6"
          role="timer"
          aria-live="off"
          aria-label="Time elapsed since we officially began"
        >
          {UNITS.map((unit, index) => (
            <motion.div
              key={unit.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="glass-card flex flex-col items-center gap-1 px-3 py-6"
            >
              <span className="font-display text-3xl font-bold text-primary sm:text-4xl tabular-nums">
                {duration ? String(duration[unit.key]).padStart(2, "0") : "00"}
              </span>
              <span className="font-body text-xs uppercase tracking-widest text-ink-soft">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center font-serifAlt text-lg italic text-ink-soft">
          and it's still not enough time with you.
        </p>
      </div>
    </section>
  );
}
