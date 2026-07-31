/**
 * JS-side mirror of the Tailwind design tokens in tailwind.config.ts.
 * Anything driven by canvas (confetti, particles, custom SVG gradients)
 * needs raw hex values rather than Tailwind classes — keep this file in
 * sync with tailwind.config.ts by hand, it's the single other source of truth.
 */
export const theme = {
  colors: {
    primary: "#FF4D8D",
    primaryDark: "#D6316E",
    secondary: "#FF7EB3",
    secondaryLight: "#FFB3D1",
    accent: "#6A1B9A",
    accentLight: "#9C4DCC",
    bloom: "#F6C453",
    background: "#FFF8FC",
    ink: "#222222",
    inkSoft: "#6B5B66",
  },
  confettiPalette: ["#FF4D8D", "#FF7EB3", "#6A1B9A", "#F6C453", "#FFB3D1"],
  /** The date the relationship officially began — single source of truth
   *  for the love counter and any "days together" copy. Stored as a UTC
   *  ISO string; consuming components should parse once and memoize. */
  relationshipStartDate: "2026-03-28T00:00:00",
  name: {
    her: "Sabin",
  },
} as const;

export type Theme = typeof theme;
