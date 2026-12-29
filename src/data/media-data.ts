import type { Img } from "@/lib/schemas/common";

/*
  src/data/media-data.ts
  Video assets. Leave null until the processed files are in public/media/.

  Archive reel (header on /archive pages), once the files exist:
    export const reelVideo = { src: "/media/reel.mp4", poster: "/media/reel-poster.webp" };
  Prepare with ffmpeg (silent, 960px wide, about 470KB):
    ffmpeg -i "Retro Film Reel.mp4" -an -vf scale=960:-2 -c:v libx264 -crf 28 -movflags +faststart reel.mp4
    ffmpeg -i "Retro Film Reel.mp4" -frames:v 1 reel-poster.webp
  Never use "Retro Film Reel (1).mp4": it has "Loading..." burned in.

  Hero background video (home page), from the design team:
    export const heroVideo = { src: "/media/hero.mp4", poster: "/media/hero-poster.webp" };
  Needs: a short seamless loop, no audio, 960px wide H.264 MP4, 600KB or less,
  plus a still poster image.
*/

export const reelVideo: { src: string; poster: string } | null = null;

export const heroVideo: { src: string; poster: string } | null = null;

/** Image for the home page About section. Replace with a real campus or fest photo. */
export const aboutImage: Img = {
  src: "/media/placeholder-photo.svg",
  alt: "Placeholder for a photo of IIIT Sri City",
  width: 1200,
  height: 900,
};
