"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface MusicContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  toggleMute: () => void;
  duckVolume: () => void;
  restoreVolume: () => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

const DEFAULT_VOLUME = 0.35;
const DUCKED_VOLUME = 0.08;

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error("useMusic must be used within MusicProvider");
  }
  return ctx;
}

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true); // starts muted — browsers block autoplay with sound

  useEffect(() => {
    const audio = new Audio("/audio/background-music.mp3");
    audio.loop = true;
    audio.volume = DEFAULT_VOLUME;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
      setIsMuted(false);
    } else {
      audio.pause();
      setIsPlaying(false);
      setIsMuted(true);
    }
  }, [isMuted]);

  const duckVolume = useCallback(() => {
    if (audioRef.current) audioRef.current.volume = DUCKED_VOLUME;
  }, []);

  const restoreVolume = useCallback(() => {
    if (audioRef.current) audioRef.current.volume = DEFAULT_VOLUME;
  }, []);

  return (
    <MusicContext.Provider
      value={{ isPlaying, isMuted, toggleMute, duckVolume, restoreVolume }}
    >
      {children}
    </MusicContext.Provider>
  );
}
