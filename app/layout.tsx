import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { MusicProvider } from "@/components/providers/music-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "For Sabin ❤️",
  description: "A love story, written for one person.",
  robots: {
    // Personal, unlisted love letter — keep it out of search indexes.
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FF4D8D",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <MusicProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </MusicProvider>
      </body>
    </html>
  );
}
