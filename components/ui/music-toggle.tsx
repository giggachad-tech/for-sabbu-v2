"use client";

import { motion } from "motion/react";
import { FaMusic, FaVolumeMute } from "react-icons/fa";
import { useMusic } from "@/components/providers/music-provider";

export function MusicToggle() {
  const { isMuted, toggleMute } = useMusic();

  return (
    <motion.button
      type="button"
      onClick={toggleMute}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.5 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className="glass-card fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center text-primary shadow-glow"
      aria-label={isMuted ? "Play background music" : "Mute background music"}
      aria-pressed={!isMuted}
    >
      {isMuted ? <FaVolumeMute size={18} /> : <FaMusic size={18} />}
    </motion.button>
  );
}
