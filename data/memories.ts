export interface Milestone {
  id: number;
  text: string;
  emphasis?: boolean;
}

// Order matters — this renders as a vertical timeline, top to bottom.
// `emphasis` marks the beats that should get the biggest visual weight
// (larger type, more glow) since they carry the most emotional weight.
export const milestones: Milestone[] = [
  { id: 1, text: "We were strangers." },
  { id: 2, text: "We became friends." },
  { id: 3, text: "You became my best friend." },
  { id: 4, text: "Life took us on different paths." },
  { id: 5, text: "After almost six years..." },
  { id: 6, text: "Destiny brought us back together.", emphasis: true },
  { id: 7, text: "You came back into my life on my birthday." },
  { id: 8, text: "Our conversations became my favorite part of every day." },
  { id: 9, text: "On March 28, 2026...", emphasis: true },
  { id: 10, text: "My favorite love story officially began." },
  { id: 11, text: "Now..." },
  { id: 12, text: "You're my forever.", emphasis: true },
];
