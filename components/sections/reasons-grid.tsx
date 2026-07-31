"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { FaHeart } from "react-icons/fa";
import { reasons } from "@/data/reasons";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

function ReasonCard({ text, index }: { text: string; index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => setIsFlipped((prev) => !prev)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 12) * 0.03 }}
      className="group relative h-40 w-full [perspective:1000px] text-left"
      aria-pressed={isFlipped}
      aria-label={isFlipped ? text : `Reason ${index + 1}, click to reveal`}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Front */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl bg-rose-gradient p-4 text-center shadow-glow [backface-visibility:hidden]"
          )}
        >
          <FaHeart className="text-white/80" size={20} />
          <span className="font-body text-sm font-medium text-white/90">
            Reason #{index + 1}
          </span>
          <span className="font-body text-xs text-white/70">tap to reveal</span>
        </div>

        {/* Back */}
        <div
          className="glass-card absolute inset-0 flex items-center justify-center p-4 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]"
        >
          <p className="font-serifAlt text-base italic text-ink">{text}</p>
        </div>
      </motion.div>
    </motion.button>
  );
}

export function ReasonsGrid() {
  const [visibleCount, setVisibleCount] = useState(12);
  const visibleReasons = reasons.slice(0, visibleCount);
  const hasMore = visibleCount < reasons.length;

  return (
    <section
      id="reasons"
      aria-label="100 reasons I love you"
      className="relative bg-background-alt py-24 sm:py-32"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="100 reasons"
          title="Why it's you"
          subtitle="I could only fit a hundred here. There are more."
          className="mb-14"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4">
          {visibleReasons.map((reason, index) => (
            <ReasonCard key={reason.id} text={reason.text} index={index} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => Math.min(reasons.length, prev + 12))}
              className="rounded-full border border-primary/40 px-8 py-3 font-body text-sm font-medium text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
            >
              Show more reasons ({reasons.length - visibleCount} left)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
