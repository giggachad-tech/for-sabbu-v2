"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FaChevronDown } from "react-icons/fa";
import { FloatingHearts } from "@/components/ui/floating-hearts";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { theme } from "@/lib/theme";

const TYPED_TEXT = "This website was made for only one person.";

function useTypewriter(text: string, speedMs: number, startDelayMs = 400) {
  const [output, setOutput] = useState("");
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setOutput(text);
      return;
    }

    let index = 0;
    let interval: ReturnType<typeof setInterval>;
    const startTimeout = setTimeout(() => {
      interval = setInterval(() => {
        index += 1;
        setOutput(text.slice(0, index));
        if (index >= text.length) clearInterval(interval);
      }, speedMs);
    }, startDelayMs);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(interval);
    };
  }, [text, speedMs, startDelayMs, prefersReducedMotion]);

  return output;
}

export function Hero() {
  const typed = useTypewriter(TYPED_TEXT, 38);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-blush-gradient"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-aurora-1 animate-aurora" />
        <div className="absolute inset-0 bg-aurora-2 animate-aurora" style={{ animationDelay: "-6s" }} />
        <div className="absolute inset-0 bg-aurora-3 animate-aurora" style={{ animationDelay: "-12s" }} />
      </div>

      <FloatingHearts count={16} />

      <div className="section-container relative z-10 flex flex-col items-center gap-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-body text-sm uppercase tracking-[0.4em] text-primary"
        >
          For {theme.name.her}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="gradient-text text-5xl font-bold leading-tight sm:text-7xl md:text-8xl"
        >
          Happy Girlfriend Day ❤️
        </motion.h1>

        <p
          className="min-h-[2rem] max-w-lg font-serifAlt text-xl italic text-ink-soft sm:text-2xl"
          aria-live="polite"
        >
          {typed}
          <span className="animate-pulse-glow">|</span>
        </p>

        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 1.6 }}
          className="mt-4 font-hand text-4xl text-accent sm:text-5xl"
        >
          {theme.name.her}
        </motion.p>
      </div>

      <motion.div
        className="absolute bottom-10 flex flex-col items-center gap-2 text-ink-soft"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      >
        <span className="font-body text-xs uppercase tracking-[0.3em]">Scroll</span>
        <FaChevronDown />
      </motion.div>
    </section>
  );
}
