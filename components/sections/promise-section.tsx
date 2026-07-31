"use client";

import { motion } from "motion/react";
import { promises } from "@/data/promises";
import { SectionHeading } from "@/components/ui/section-heading";

function PromiseLine({ text, index }: { text: string; index: number }) {
  return (
    <motion.p
      initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, delay: (index % 6) * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="font-hand text-2xl leading-relaxed text-ink sm:text-3xl"
    >
      {text}
    </motion.p>
  );
}

export function PromiseSection() {
  return (
    <section
      id="promises"
      aria-label="My promises to you"
      className="relative bg-background py-24 sm:py-32"
    >
      <div className="section-container">
        <SectionHeading eyebrow="In writing" title="What I promise you" className="mb-14" />

        <div
          className="relative mx-auto max-w-2xl rounded-sm bg-white p-10 shadow-glass sm:p-14"
          style={{
            backgroundImage:
              "repeating-linear-gradient(180deg, transparent 0, transparent 47px, rgba(106,27,154,0.12) 48px)",
          }}
        >
          <div
            className="absolute bottom-0 left-10 top-0 w-px bg-primary/20 sm:left-14"
            aria-hidden
          />
          <div className="flex flex-col gap-6 pl-6 sm:pl-10">
            {promises.map((promise, index) => (
              <PromiseLine key={promise.id} text={promise.text} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
