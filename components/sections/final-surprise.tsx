"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { FaHeart, FaTimes } from "react-icons/fa";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { theme } from "@/lib/theme";

function launchConfetti() {
  const colors = [...theme.confettiPalette];

  const duration = 2500;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0 },
      colors,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1 },
      colors,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();

  confetti({
    particleCount: 140,
    spread: 100,
    origin: { y: 0.6 },
    colors,
    scalar: 1.1,
  });
}

export function FinalSurprise() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleClick = () => {
    setIsRevealed(true);
    launchConfetti();

    if (!prefersReducedMotion) {
      setIsShaking(true);
      window.setTimeout(() => setIsShaking(false), 600);
    }
  };

  return (
    <section
      id="surprise"
      aria-label="One more surprise"
      className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden bg-background-alt py-24"
    >
      <motion.div
        animate={
          isShaking
            ? { x: [0, -6, 6, -6, 6, 0], y: [0, 4, -4, 4, -4, 0] }
            : { x: 0, y: 0 }
        }
        transition={{ duration: 0.5 }}
        className="section-container flex flex-col items-center gap-8 text-center"
      >
        <p className="font-serifAlt text-xl italic text-ink-soft">
          One last thing...
        </p>

        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <MagneticButton onClick={handleClick} className="text-lg sm:text-xl">
            Don&apos;t Click ❤️
          </MagneticButton>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {isRevealed && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsRevealed(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Surprise message"
          >
            <motion.div
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, scale: 0.7, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="glass-card relative max-w-sm p-10 text-center shadow-glow-lg"
            >
              <button
                type="button"
                onClick={() => setIsRevealed(false)}
                aria-label="Close"
                className="absolute right-4 top-4 text-ink-soft transition-colors hover:text-primary"
              >
                <FaTimes size={18} />
              </button>
              <FaHeart className="mx-auto mb-4 text-primary" size={40} />
              <h3 className="mb-3 font-display text-2xl font-bold text-ink">
                I told you not to click it.
              </h3>
              <p className="font-serifAlt text-lg italic text-ink-soft">
                But I&apos;m glad you did — the same way I&apos;m glad you came back
                into my life. Some things are worth the risk.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
