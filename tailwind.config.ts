import type { Config } from "tailwindcss";

// ---------------------------------------------------------------------------
// DESIGN TOKENS — "for-sabin"
//
// Palette (from the brief, plus two supporting tones pulled from her favorite
// flowers so the site can breathe beyond pink without drifting off-brand):
//   primary     #FF4D8D  — the site's heartbeat, CTAs, active states
//   secondary   #FF7EB3  — softer rose, gradients, hover states
//   accent      #6A1B9A  — deep orchid, used sparingly for depth & contrast
//   bloom       #F6C453  — sunflower gold, used ONLY as a rare warm spark
//   background  #FFF8FC  — warm blush-white canvas
//   ink         #222222  — primary text
//   ink-soft    #6B5B66  — secondary text, muted plum-grey
//
// Type roles:
//   display     Playfair Display — the voice of the big emotional beats
//   serif-alt   Cormorant Garamond — quieter, more intimate display moments
//   body        DM Sans — everyday reading
//   hand        (Caveat, loaded separately) — the handwritten letters/promises
// ---------------------------------------------------------------------------

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF4D8D",
          light: "#FF7EB3",
          dark: "#D6316E",
        },
        secondary: {
          DEFAULT: "#FF7EB3",
          light: "#FFB3D1",
        },
        accent: {
          DEFAULT: "#6A1B9A",
          light: "#9C4DCC",
          dark: "#4A0E70",
        },
        bloom: {
          DEFAULT: "#F6C453",
          soft: "#FBE3A1",
        },
        background: {
          DEFAULT: "#FFF8FC",
          alt: "#FDEFF6",
        },
        ink: {
          DEFAULT: "#222222",
          soft: "#6B5B66",
          faint: "#9C8A96",
        },
        glass: {
          light: "rgba(255, 255, 255, 0.55)",
          border: "rgba(255, 255, 255, 0.35)",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        serifAlt: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        hand: ["var(--font-caveat)", "cursive"],
      },
      backgroundImage: {
        "aurora-1":
          "radial-gradient(circle at 20% 20%, rgba(255,77,141,0.35), transparent 55%)",
        "aurora-2":
          "radial-gradient(circle at 80% 30%, rgba(106,27,154,0.28), transparent 55%)",
        "aurora-3":
          "radial-gradient(circle at 50% 80%, rgba(255,126,179,0.30), transparent 55%)",
        "rose-gradient": "linear-gradient(135deg, #FF4D8D 0%, #6A1B9A 100%)",
        "blush-gradient": "linear-gradient(180deg, #FFF8FC 0%, #FDEFF6 100%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 77, 141, 0.35)",
        "glow-lg": "0 0 80px rgba(255, 77, 141, 0.45)",
        glass: "0 8px 32px rgba(106, 27, 154, 0.12)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        "aurora-shift": {
          "0%, 100%": { transform: "translate(0%, 0%) scale(1)" },
          "50%": { transform: "translate(3%, -2%) scale(1.05)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        aurora: "aurora-shift 18s ease-in-out infinite",
      },
      transitionTimingFunction: {
        "soft-out": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
