"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { useMusic } from "@/components/providers/music-provider";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { theme } from "@/lib/theme";

const FINAL_LETTER_LINES = [
  `Dear ${theme.name.her},`,
  "",
  "Thank you for coming back into my life.",
  "Thank you for being my best friend before you ever had to become anything more.",
  "Thank you for becoming my home, without either of us really deciding it — it just happened, the way the right things do.",
  "Thank you for choosing me, and for letting me choose you back, every single day since.",
  "Thank you for believing in us, even after six years of not knowing where the other one was.",
  "Thank you for making ordinary moments — a text, a coffee, a Tuesday — feel like something worth keeping.",
  "",
  "If I could live my life a thousand times, in a thousand different ways...",
  "I would still find my way back to you, every time.",
];

export function FinalLetter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-30%" });
  const { duckVolume, restoreVolume, isPlaying } = useMusic();
  const prefersReducedMotion = usePrefersReducedMotion();

  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (isPlaying) {
      if (isInView) duckVolume();
      else restoreVolume();
    }
    return () => restoreVolume();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, isPlaying]);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setVisibleLines(FINAL_LETTER_LINES.length);
      return;
    }

    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setVisibleLines(count);
      if (count >= FINAL_LETTER_LINES.length) clearInterval(interval);
    }, 650);

    return () => clearInterval(interval);
  }, [isInView, prefersReducedMotion]);

  return (
    <section
      id="final-letter"
      aria-label="A letter for you"
      ref={sectionRef}
      className="relative bg-background py-24 sm:py-32"
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotateX: -8 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl rounded-sm bg-white p-10 shadow-glass sm:p-16"
        >
          <div className="flex min-h-[420px] flex-col gap-3">
            {FINAL_LETTER_LINES.slice(0, visibleLines).map((line, index) =>
              line === "" ? (
                <div key={index} className="h-2" />
              ) : (
                <p
                  key={index}
                  className="font-hand text-2xl leading-relaxed text-ink sm:text-3xl"
                >
                  {line}
                </p>
              )
            )}
          </div>

          {visibleLines >= FINAL_LETTER_LINES.length && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="mt-8 text-right font-hand text-2xl text-accent"
            >
              — always yours
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
