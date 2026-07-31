"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FaHeart } from "react-icons/fa";

interface LoadingScreenProps {
  onFinish: () => void;
}

export function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + Math.random() * 14 + 6);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsDone(true), 400);
        }
        return next;
      });
    }, 180);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {!isDone && (
        <motion.div
          key="loading-screen"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-blush-gradient"
        >
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-aurora-1 animate-aurora" />
            <div className="absolute inset-0 bg-aurora-2 animate-aurora" />
          </div>

          <motion.div
            className="relative"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute inset-0 rounded-full bg-primary/40 blur-2xl" />
            <FaHeart className="relative text-primary drop-shadow-glow" size={64} />
          </motion.div>

          <p className="relative font-serifAlt text-xl italic text-ink-soft">
            Loading our memories...
          </p>

          <div className="relative h-1.5 w-64 overflow-hidden rounded-full bg-white/60">
            <motion.div
              className="h-full rounded-full bg-rose-gradient"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
