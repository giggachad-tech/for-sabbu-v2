"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { LoadingScreen } from "@/components/sections/loading-screen";
import { Hero } from "@/components/sections/hero";
import { MouseFollower } from "@/components/ui/mouse-follower";
import { MusicToggle } from "@/components/ui/music-toggle";

// Below-the-fold sections are code-split so the hero paints as fast as
// possible; each chunk loads as the person scrolls toward it.
const StoryTimeline = dynamic(() =>
  import("@/components/sections/story-timeline").then((m) => m.StoryTimeline)
);
const PhotoGallery = dynamic(() =>
  import("@/components/sections/photo-gallery").then((m) => m.PhotoGallery)
);
const LoveCounter = dynamic(() =>
  import("@/components/sections/love-counter").then((m) => m.LoveCounter)
);
const ReasonsGrid = dynamic(() =>
  import("@/components/sections/reasons-grid").then((m) => m.ReasonsGrid)
);
const HeartGarden = dynamic(() =>
  import("@/components/sections/heart-garden").then((m) => m.HeartGarden)
);
const SecretLetters = dynamic(() =>
  import("@/components/sections/secret-letters").then((m) => m.SecretLetters)
);
const PromiseSection = dynamic(() =>
  import("@/components/sections/promise-section").then((m) => m.PromiseSection)
);
const FinalLetter = dynamic(() =>
  import("@/components/sections/final-letter").then((m) => m.FinalLetter)
);
const FinalSurprise = dynamic(() =>
  import("@/components/sections/final-surprise").then((m) => m.FinalSurprise)
);
const Ending = dynamic(() =>
  import("@/components/sections/ending").then((m) => m.Ending)
);

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      <LoadingScreen onFinish={() => setIsLoaded(true)} />

      {isLoaded && (
        <>
          <MouseFollower />
          <MusicToggle />

          <main>
            <Hero />
            <StoryTimeline />
            <PhotoGallery />
            <LoveCounter />
            <ReasonsGrid />
            <HeartGarden />
            <SecretLetters />
            <PromiseSection />
            <FinalLetter />
            <FinalSurprise />
            <Ending />
          </main>
        </>
      )}
    </>
  );
}
