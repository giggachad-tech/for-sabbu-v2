"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { photos } from "@/data/photos";
import { SectionHeading } from "@/components/ui/section-heading";

export function PhotoGallery() {
  return (
    <section
      id="gallery"
      aria-label="Photo memories"
      className="relative overflow-hidden bg-background-alt py-24 sm:py-32"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Moments"
          title="Little pieces of us"
          subtitle="Every photo is a place I'd go back to, exactly as it was."
          className="mb-16"
        />

        <div className="flex flex-wrap items-start justify-center gap-8 sm:gap-10">
          {photos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
              className="group w-56 rounded-sm bg-white p-3 pb-6 shadow-glass sm:w-64"
              style={{ animationDelay: `${index * 0.4}s` }}
            >
              <div className="relative aspect-[4/5] w-full animate-float overflow-hidden bg-background-alt">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 640px) 224px, 256px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <figcaption className="mt-3 text-center font-hand text-lg text-ink-soft">
                {photo.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
