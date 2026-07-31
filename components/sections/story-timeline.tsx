"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { milestones } from "@/data/memories";
import { cn } from "@/lib/utils";

function TimelineItem({
  text,
  emphasis,
  index,
}: {
  text: string;
  emphasis?: boolean;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex items-center gap-6 py-6 pl-12 sm:pl-20"
    >
      <span
        className={cn(
          "absolute left-3 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full sm:left-6",
          emphasis ? "bg-primary shadow-glow" : "bg-secondary/70"
        )}
        aria-hidden
      />
      <p
        className={cn(
          "font-serifAlt italic text-ink-soft",
          emphasis
            ? "text-3xl font-semibold not-italic text-accent sm:text-4xl"
            : "text-xl sm:text-2xl"
        )}
      >
        {text}
      </p>
    </motion.div>
  );
}

export function StoryTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="story"
      aria-label="Our story"
      ref={containerRef}
      className="relative bg-background py-24 sm:py-32"
    >
      <div className="section-container">
        <div className="mb-16 text-center">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary">
            Our story
          </p>
          <h2 className="mt-4 text-4xl font-bold text-ink sm:text-5xl">
            How we got here
          </h2>
        </div>

        <div className="relative mx-auto max-w-2xl">
          <div
            className="absolute left-4 top-0 h-full w-px bg-secondary/20 sm:left-7"
            aria-hidden
          />
          <motion.div
            className="absolute left-4 top-0 w-px origin-top bg-rose-gradient sm:left-7"
            style={{ height: lineHeight }}
            aria-hidden
          />

          {milestones.map((milestone, index) => (
            <TimelineItem
              key={milestone.id}
              text={milestone.text}
              emphasis={milestone.emphasis}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
