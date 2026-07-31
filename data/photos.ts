export interface Photo {
  id: number;
  src: string;
  caption: string;
  rotation: number; // deg, for the polaroid scatter effect
}

// Add more photos anytime by dropping a file into /public/images and adding
// a matching line below — the gallery renders whatever's in this list.
export const photos: Photo[] = [
  { id: 1, src: "/images/beginning.jpeg", caption: "the beginning of us, again", rotation: -6 },
  { id: 2, src: "/images/day.jpeg", caption: "just another day, made better by you", rotation: 4 },
  { id: 3, src: "/images/favsmile.jpeg", caption: "your favorite smile", rotation: -3 },
  { id: 4, src: "/images/mid-glow.jpeg", caption: "you, mid-sentence, mid-glow", rotation: 7 },
  { id: 5, src: "/images/us.jpeg", caption: "us", rotation: -5 },
  { id: 6, src: "/images/home.jpeg", caption: "home, wherever you are", rotation: 2 },
];
