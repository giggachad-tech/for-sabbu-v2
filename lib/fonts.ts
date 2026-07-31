import { Playfair_Display, Cormorant_Garamond, DM_Sans, Caveat } from "next/font/google";

// Big emotional beats: hero title, section headers
export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

// Quieter, intimate display moments (timeline captions, pull-quotes)
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Everyday reading — body copy, UI labels
export const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

// The handwritten voice — promises, secret letters, the final letter
export const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const fontVariables = [
  playfair.variable,
  cormorant.variable,
  dmSans.variable,
  caveat.variable,
].join(" ");
