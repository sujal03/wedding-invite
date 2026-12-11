# 💍 Interactive Wedding Invitation

A production-quality, mobile-first interactive Indian wedding invitation —
a 3D velvet book you tap open, a pull-tassel scroll reveal, 3D card
carousels, falling rose petals, a live countdown, and optional background
music. Built as a fully static site deployable to Netlify Drop.

**Stack:** Vite + React 18 + TypeScript · Tailwind CSS · GSAP (ScrollTrigger) ·
Framer Motion · Lenis · Howler.js · canvas-confetti

> Note: the 3D book opening uses pure CSS 3D (`perspective` +
> `preserve-3d`) instead of Three.js/WebGL. For a single flat cover swing
> it looks identical, keeps the bundle tiny, and guarantees 60fps on
> mid-range phones — with zero WebGL compatibility issues.

---

## 1. Make it yours (5 minutes)

### a) Wedding details — `src/data/wedding.ts`

Every name, date, venue and function lives in **one file**:
`src/data/wedding.ts`. Search for `[SQUARE BRACKETS]` and replace each
placeholder:

| Placeholder | What it is |
| --- | --- |
| `[GROOM NAME]` / `[GROOM FATHER]` / `[GROOM MOTHER]` | Groom + parents |
| `[BRIDE NAME]` / `[BRIDE FATHER]` / `[BRIDE MOTHER]` | Bride + parents |
| `[DAY, DATE MONTH YEAR]` | Wedding date as it should read |
| `[MUHURAT TIME]` | Pheras time |
| `muhuratISO` | Real date/time used by countdown + calendar file (e.g. `'2026-02-14T19:30:00+05:30'`) |
| `[VENUE NAME, FULL ADDRESS]` | Venue |
| `[PASTE MAPS LINK]` | Google Maps share link |
| `[FAMILY A]` / `[FAMILY B]` | Closing family names |
| `[YOUTUBE LINK]` | Used only if you skip the MP3 |

The six functions (Mata Pujan, Haldi, Mehendi, Sangeet, Baraat & Pheras,
Reception) and their `[____]` day/date/time/place cells are in the same
file, in the `functions` array.

### b) Photos — `public/photos/`

Add `photo1.jpg` … `photo8.jpg` (portrait looks best, < 400 KB each —
compress at squoosh.app). `photo1.jpg` is the hero (first-page background
+ WhatsApp preview). Captions go in `storyPhotos` in `wedding.ts`.
See `public/photos/README.md`.

### c) Song — `public/song.mp3`

Drop an MP3 named `song.mp3` into `public/`. It autoplays (faded in ~2s
after the book opens), loops, and gets a floating play/pause button.
If you skip it, the button becomes an "Our song" link to your
`[YOUTUBE LINK]`. See `public/SONG.md`.

---

## 2. Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## 3. Build

```bash
npm run build    # produces ./out — a fully static folder, relative paths
npm run preview  # serve ./out locally to sanity-check
```

## 4. Deploy to Netlify Drop

1. Run `npm run build`.
2. Go to **https://app.netlify.com/drop**.
3. Drag the **`out/`** folder (or a `.zip` of its *contents* — not the
   folder itself) onto the page.
4. Once deployed, click **Site settings → Change site name** and rename it
   (e.g. `arjun-and-diya-wedding`), so the link becomes
   `https://arjun-and-diya-wedding.netlify.app`.

That's it — share the link. The WhatsApp/Twitter link preview (couple's
names, date + venue, hero photo) is already configured in `index.html`
via Open Graph + Twitter meta tags.

---

## Project structure

```
src/
  data/wedding.ts              ← ALL wedding details (edit this first)
  context/AppContext.tsx       ← bookOpened / audioOn / photosLoaded state
  lib/ics.ts                   ← .ics calendar generator
  lib/useSmoothScroll.ts       ← Lenis + GSAP ScrollTrigger wiring
  lib/hooks.ts                 ← blur-in reveals, in-view pause, tab-hidden
  components/
    Loader.tsx                 ← preloader with gold Ganesh progress ring
    Book/BookCover.tsx         ← 3D velvet book opening (CSS 3D)
    Invite/FirstPage.tsx       ← typed names GSAP timeline
    SaveTheDate/TasselScroll.tsx ← tassel drag → scroll reveal, countdown, ICS
    Carousels/Coverflow.tsx    ← hand-rolled 3D coverflow (shared)
    Carousels/Festivities.tsx  ← function cards w/ dress-code swatches
    Carousels/OurStory.tsx     ← photo carousel w/ tap-to-zoom
    Reception.tsx              ← wine + gold card, sparkles, blooming flowers
    LocationSection.tsx        ← illustrated map, animated route, copy address
    Closing.tsx                ← farewell + families + replay button
    MusicButton.tsx            ← Howler player w/ iOS unlock / YT fallback
    Petals.tsx                 ← canvas petal particles (pauses off-screen)
    Decor/Emblems.tsx          ← all inline SVGs (Ganesh, rose, marigold…)
    Decor/Flourish.tsx         ← corner roses + marigold garland
```

## Performance notes

- First load ≪ 3 MB excluding photos; everything heavy is behind the loader.
- `filter: blur()` is never animated on large surfaces (neighbours in the
  carousels are small cards; backgrounds are pre-blurred gradients).
- Petals/sparkles pause when the tab is hidden; carousels pause when off-screen.
- Touch targets ≥ 44px, `dvh` sections, `-webkit-tap-highlight-color: transparent`.
- Animations stay on by design (it's a celebration invite); only particle
  counts are reduced on small screens.
