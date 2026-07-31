"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FaEnvelope, FaTimes } from "react-icons/fa";
import { letters, type Letter } from "@/data/messages";
import { SectionHeading } from "@/components/ui/section-heading";

const CATEGORY_LABEL: Record<Letter["category"], string> = {
  funny: "funny",
  cute: "cute",
  emotional: "for the heart",
  romantic: "romantic",
  future: "someday",
};

interface EnvelopeSlot {
  id: number;
  left: number;
  top: number;
  delay: number;
}

export function SecretLetters() {
  const [openLetter, setOpenLetter] = useState<Letter | null>(null);
  const [openedIds, setOpenedIds] = useState<Set<number>>(new Set());

  const slots = useMemo<EnvelopeSlot[]>(
    () =>
      letters.map((letter, i) => ({
        id: letter.id,
        left: 8 + ((i * 37) % 84),
        top: 10 + ((i * 53) % 78),
        delay: (i % 6) * 0.4,
      })),
    []
  );

  const handleOpen = (letter: Letter) => {
    setOpenLetter(letter);
    setOpenedIds((prev) => new Set(prev).add(letter.id));
  };

  return (
    <section
      id="letters"
      aria-label="Secret letters"
      className="relative overflow-hidden bg-background-alt py-24 sm:py-32"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Open one"
          title="Secret letters"
          subtitle="Funny ones, soft ones, honest ones. Pick an envelope."
          className="mb-12"
        />

        <div className="relative mx-auto h-[560px] w-full max-w-4xl rounded-3xl bg-white/40 shadow-glass sm:h-[520px]">
          {slots.map((slot) => {
            const letter = letters.find((l) => l.id === slot.id);
            if (!letter) return null;
            const isOpened = openedIds.has(letter.id);

            return (
              <motion.button
                key={slot.id}
                type="button"
                onClick={() => handleOpen(letter)}
                style={{ left: `${slot.left}%`, top: `${slot.top}%` }}
                className="absolute flex flex-col items-center gap-1 rounded-xl p-2 focus-visible:bg-white/60"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4 + (slot.id % 3),
                  delay: slot.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.15 }}
                aria-label={`Open a secret letter${isOpened ? " (already read)" : ""}`}
              >
                <FaEnvelope
                  size={30}
                  className={isOpened ? "text-primary/40" : "text-primary"}
                />
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {openLetter && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-6 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenLetter(null)}
              role="dialog"
              aria-modal="true"
              aria-label="Letter contents"
            >
              <motion.div
                onClick={(event) => event.stopPropagation()}
                initial={{ opacity: 0, scale: 0.85, rotateX: -20 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card relative w-full max-w-md p-8 sm:p-10"
              >
                <button
                  type="button"
                  onClick={() => setOpenLetter(null)}
                  aria-label="Close letter"
                  className="absolute right-4 top-4 text-ink-soft transition-colors hover:text-primary"
                >
                  <FaTimes size={18} />
                </button>
                <p className="mb-2 font-body text-xs uppercase tracking-widest text-primary">
                  {CATEGORY_LABEL[openLetter.category]}
                </p>
                <h3 className="mb-4 font-display text-2xl font-semibold text-ink">
                  {openLetter.title}
                </h3>
                <p className="font-hand text-2xl leading-relaxed text-ink-soft">
                  {openLetter.message}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
