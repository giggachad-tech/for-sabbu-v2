"use client";

import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FaHeart } from "react-icons/fa";
import { GiButterfly, GiFlowerPot } from "react-icons/gi";
import { Sparkles, type SparklePoint } from "@/components/ui/sparkles";
import { SectionHeading } from "@/components/ui/section-heading";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

interface Bloom {
  id: string;
  x: number;
  y: number;
  kind: "flower" | "butterfly" | "heart";
}

let idCounter = 0;
const nextId = () => `bloom-${idCounter++}-${Date.now()}`;

export function HeartGarden() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [blooms, setBlooms] = useState<Bloom[]>([]);
  const [sparkles, setSparkles] = useState<SparklePoint[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const kinds: Bloom["kind"][] = ["flower", "butterfly", "heart"];
      const kind = kinds[Math.floor(Math.random() * kinds.length)] ?? "flower";

      const bloomId = nextId();
      setBlooms((prev) => [...prev.slice(-24), { id: bloomId, x, y, kind }]);

      if (!prefersReducedMotion) {
        setSparkles((prev) => [
          ...prev,
          { id: `${bloomId}-sparkle`, x: x - 10, y: y - 10 },
        ]);
      }

      // Prune old blooms so the DOM doesn't grow unbounded during a long visit.
      window.setTimeout(() => {
        setBlooms((prev) => prev.filter((b) => b.id !== bloomId));
      }, 4000);
    },
    [prefersReducedMotion]
  );

  const removeSparkle = useCallback((id: string) => {
    setSparkles((prev) => prev.filter((s) => s.id !== id));
  }, []);

  return (
    <section
      id="garden"
      aria-label="Interactive heart garden"
      className="relative bg-background py-24 sm:py-32"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Plant something"
          title="Our little garden"
          subtitle="Click anywhere below. Grow something with me."
          className="mb-10"
        />

        <div
          ref={containerRef}
          onClick={handleClick}
          role="button"
          tabIndex={0}
          aria-label="Click anywhere in this area to bloom a flower, butterfly, or heart"
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              const rect = containerRef.current?.getBoundingClientRect();
              if (rect) {
                setBlooms((prev) => [
                  ...prev.slice(-24),
                  { id: nextId(), x: rect.width / 2, y: rect.height / 2, kind: "flower" },
                ]);
              }
            }
          }}
          className="relative h-[420px] w-full cursor-pointer overflow-hidden rounded-3xl bg-gradient-to-b from-background-alt to-white shadow-glass sm:h-[480px]"
        >
          <p className="pointer-events-none absolute inset-x-0 top-8 text-center font-serifAlt text-lg italic text-ink-faint">
            click anywhere ✦
          </p>

          <AnimatePresence>
            {blooms.map((bloom) => (
              <motion.div
                key={bloom.id}
                className="pointer-events-none absolute"
                style={{ left: bloom.x - 14, top: bloom.y - 14 }}
                initial={{ opacity: 0, scale: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0, 1, 1, 0.8],
                  y: bloom.kind === "heart" ? -80 : 0,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 3.5, ease: "easeOut" }}
              >
                {bloom.kind === "flower" && (
                  <GiFlowerPot className="text-primary" size={28} />
                )}
                {bloom.kind === "butterfly" && (
                  <GiButterfly className="text-accent" size={26} />
                )}
                {bloom.kind === "heart" && (
                  <FaHeart className="text-secondary" size={22} />
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          <Sparkles points={sparkles} onComplete={removeSparkle} />
        </div>
      </div>
    </section>
  );
}
