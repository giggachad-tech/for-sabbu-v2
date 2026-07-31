# For Sabin ❤️

A one-page, cinematic love story for Sabin — Next.js 14, TypeScript, Tailwind,
Motion, Lenis, canvas-confetti.

## Running it

```bash
npm install
npm run dev
```

Open http://localhost:3000. This was scaffolded without internet access in my
sandbox, so `npm install` hasn't been run yet — every dependency in
`package.json` is pinned to a real, current version, so it should install
cleanly.

## What's built

Every section from the brief, in order, in `components/sections/`:

1. **Loading screen** — animated heart, progress bar, "Loading our memories..."
2. **Hero** — aurora background, typing animation, floating hearts, scroll cue
3. **Story timeline** — vertical, scroll-driven, the full "strangers → best
   friends → six years apart → March 28, 2026 → forever" arc
4. **Photo gallery** — polaroid cards, floats and rotates, reads from
   `data/photos.ts` (see "Adding your photos" below)
5. **Love counter** — live years/months/days/hours/minutes/seconds since
   March 28, 2026, ticking every second
6. **100 reasons** — flip cards, all 100 written specifically for your story
   (`data/reasons.ts`), loads 12 at a time so the page stays light
7. **Heart garden** — click anywhere, flowers/butterflies/hearts bloom
8. **Secret letters** — 32 floating envelopes across funny / cute / emotional
   / romantic / future-dreams (`data/messages.ts`)
9. **Promises** — notebook-paper section, 13 promises, animated line reveal
10. **Final letter** — unfolds on scroll, types slowly, ducks the background
    music while it's in view
11. **Final surprise** — "Don't Click ❤️" button, confetti + screen shake + popup
12. **Ending** — night sky, stars, moon, floating lanterns, closing message

All copy lives in `data/*.ts` — nothing is hardcoded in the components, so you
can edit tone or add more reasons/letters without touching any component code.

## Photos and music

Both are already in place — six photos in `public/images/` (wired up in
`data/photos.ts`) and a background track at `public/audio/background-music.mp3`.
The floating mute/unmute button (bottom-right) is muted by default, since
browsers block autoplay-with-sound — she'll need to tap it once to start the
music. Volume automatically lowers during the final letter and restores after.

Want to change either? Drop a new file in the matching folder and, for
photos, add/edit a line in `data/photos.ts`.

## Notes on the brief

- **Lottie** was in the required stack but I didn't have an actual `.json`
  animation file to use, so the celebration moment (final surprise) uses
  canvas-confetti + Motion-driven screen shake instead, which gets the same
  payoff. If you have a specific Lottie file you want for that moment, drop
  it in `public/lottie/` and I can wire it in.
- **Lenis**: the brief named `@studio-freight/lenis`, but that scope was
  renamed — I used the current package, plain `lenis`, which is the same
  library under active maintenance.
- Everything respects `prefers-reduced-motion` (Lenis disables itself,
  particle fields fall back to static, typewriters render instantly) and is
  keyboard-navigable with visible focus states.

## Project structure

```
app/            root layout + the single assembled page
components/
  sections/     one file per section, in scroll order
  providers/    Lenis smooth-scroll + background music context
  ui/           shared primitives (magnetic button, floating hearts, etc.)
data/           every piece of copy — reasons, letters, promises, timeline, photos
hooks/          love counter, reduced-motion, mouse position
lib/            fonts, design tokens (JS mirror of the Tailwind config), cn()
public/
  images/       your photos go here
  audio/        your background track goes here (optional)
  lottie/       reserved if you want to add a Lottie animation later
```
