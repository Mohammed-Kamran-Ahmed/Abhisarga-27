# Story film contract with D1

The home story remains server-rendered and readable without video. D1 owns the home page and can integrate the player by importing only `StoryFilm` from `@/components/story/film/StoryFilm`.

```tsx
import StoryFilm from "@/components/story/film/StoryFilm";
import { storySectionClass } from "@/components/story/film/constants";

<div id="story">
  <StoryFilm />
  <section data-scene="1" className={storySectionClass}>...</section>
  <section data-scene="2" className={storySectionClass}>...</section>
  <section data-scene="3" className={storySectionClass}>...</section>
  <section data-scene="4" className={storySectionClass}>...</section>
  <section data-scene="5" className={storySectionClass}>...</section>
  <section data-scene="6" className={storySectionClass}>...</section>
</div>
<div id="after-story">...</div>
```

Each section must be at least `100vh` tall. Keep the six sections in scene order and provide their text as ordinary server-rendered HTML. Import `storySectionClass` from `@/components/story/film/constants` and use it as a class on each section. It establishes the stacking layer above the fixed film and forces the section background transparent. Do not add `data-theme` or an opaque `bg-*`/`surface-*` class to those sections; use backgrounds on inner content instead. The cinema CSS is loaded by `globals.css`. The player discovers sections by `#story [data-scene]`; it does not require D1 to import any other player module. Keep `#after-story` immediately after the story so the always-visible skip link has a target.

`StoryFilm` uses a scroll-scrubbed canvas sequence on eligible devices, with `PosterLayer` as the phone, reduced-motion, slow-connection, or load-failure fallback. The player reads `/media/story/timeline.json` with `{ total, frames: { count, fps, width, height, pattern }, clips: [{ id, scene, start, end, startFrame, endFrame }] }`, in clip order `projector`, `bridgeA`, `filmstrip`, `bridgeB`, `reel`, `bridgeC`, `marquee`. The MP4s remain build outputs and the six poster paths are `/media/story/poster-1.webp` through `poster-6.webp`. `SponsorMarquee` is an optional server component for scene 6, exported from `@/components/story/film/ScenesSixOverlay`.

The dev-only reference route is `/story-lab`. The film source and poster files, timeline JSON, and phoenix loader assets must be present under `public/media` for the film path to run. Add the provided phoenix loader as `public/media/phoenix.gif`, then create `phoenix.webp` and `phoenix-still.webp` with ffmpeg when it is available.
