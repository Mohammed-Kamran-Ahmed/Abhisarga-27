import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ffmpeg = process.env.FFMPEG_PATH || require("ffmpeg-static");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, "media-src", "story");
const outputDir = path.join(root, "public", "media", "story");
const framesDir = path.join(outputDir, "frames");
const FRAME_RATE = 15;
const FRAME_WIDTH = 960;
const FRAME_HEIGHT = 540;
const sourceClips = [
  ["projector", "01_projector.mp4"],
  ["bridgeA", "02_bridgeA.mp4"],
  ["filmstrip", "03_filmstrip.mp4"],
  ["bridgeB", "04_bridgeB.mp4"],
  ["reel", "05_reel.mp4"],
  ["bridgeC", "06_bridgeC.mp4"],
  ["marquee", "07_marquee.mp4"],
];

function run(args, label) {
  const result = spawnSync(ffmpeg, args, { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${label} failed:\n${result.stderr || result.stdout}`);
  return result;
}

function durationOf(file) {
  const result = spawnSync(ffmpeg, ["-hide_banner", "-i", file], { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
  const details = `${result.stderr ?? ""}\n${result.stdout ?? ""}`;
  const match = details.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!match) throw new Error(`Could not read video duration for ${file}:\n${details}`);
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
}

if (!ffmpeg) throw new Error("ffmpeg-static did not provide an ffmpeg executable.");
mkdirSync(outputDir, { recursive: true });
const sourcePaths = sourceClips.map(([, filename]) => path.join(sourceDir, filename));
for (const file of sourcePaths) if (!existsSync(file)) throw new Error(`Missing story source clip: ${path.relative(root, file)}`);
const outputPaths = ["story-desktop.mp4", "story-mobile.mp4", "timeline.json", ...Array.from({ length: 6 }, (_, index) => `poster-${index + 1}.webp`)].map((name) => path.join(outputDir, name));
if (outputPaths.every(existsSync) && !process.argv.includes("--force")) {
  const newestSource = Math.max(...sourcePaths.map((file) => statSync(file).mtimeMs));
  const oldestOutput = Math.min(...outputPaths.map((file) => statSync(file).mtimeMs));
  let framesCurrent = false;
  try {
    const previous = JSON.parse(readFileSync(path.join(outputDir, "timeline.json"), "utf8"));
    framesCurrent = Number.isInteger(previous.frames?.count) && previous.frames.count > 0 &&
      Array.from({ length: previous.frames.count }, (_, index) => existsSync(path.join(framesDir, `f${String(index + 1).padStart(4, "0")}.webp`))).every(Boolean);
  } catch {
    framesCurrent = false;
  }
  if (oldestOutput >= newestSource && framesCurrent) {
    console.log(`Story assets are current in ${path.relative(root, outputDir)}.`);
    process.exit(0);
  }
}
const clips = sourceClips.map(([id, filename]) => {
  const file = path.join(sourceDir, filename);
  if (!existsSync(file)) throw new Error(`Missing story source clip: ${path.relative(root, file)}`);
  return { id, filename, file, duration: durationOf(file) };
});

const tempDir = mkdtempSync(path.join(tmpdir(), "abisarga-story-"));
try {
  // Full 1280x720 frame, no crop (watermark kept on purpose), short crossfades at every join.
  const XFADE = 0.5;
  // Seconds to cut from the start of a clip (the marquee clip starts with its bulbs off, but bridge C already ends lit).
  const TRIM_START = { marquee: 1.8 };
  // Keep a clip only up to this second (bridge C dims its bulbs after ~2.8s, so cut before it goes dark).
  const TRIM_END = { bridgeC: 3.0 };
  for (const clip of clips) {
    const end = Math.min(TRIM_END[clip.id] ?? clip.duration, clip.duration);
    clip.duration = end - (TRIM_START[clip.id] ?? 0);
  }
  const trimFilter = (id) => (TRIM_START[id] || TRIM_END[id]) ? `trim=${TRIM_START[id] ? `start=${TRIM_START[id]}` : ""}${TRIM_START[id] && TRIM_END[id] ? ":" : ""}${TRIM_END[id] ? `end=${TRIM_END[id]}` : ""},` : "";
  const desktop = path.join(outputDir, "story-desktop.mp4");
  const inputs = clips.flatMap(({ file }) => ["-i", file]);
  const prep = clips.map((clip, i) => `[${i}:v]${trimFilter(clip.id)}scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,fps=24,format=yuv420p,setpts=PTS-STARTPTS[v${i}]`);
  const fades = [];
  let last = "v0";
  let offset = 0;
  clips.slice(0, -1).forEach((clip, i) => {
    offset += clip.duration - XFADE;
    const out = i === clips.length - 2 ? "vout" : `x${i}`;
    fades.push(`[${last}][v${i + 1}]xfade=transition=fade:duration=${XFADE}:offset=${offset.toFixed(3)}[${out}]`);
    last = out;
  });
  run([
    "-y", "-hide_banner", "-loglevel", "error", ...inputs,
    "-filter_complex", [...prep, ...fades].join(";"), "-map", "[vout]",
    "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "22", "-g", "8", "-pix_fmt", "yuv420p", "-movflags", "+faststart", desktop,
  ], "desktop story encode");
  rmSync(framesDir, { recursive: true, force: true });
  mkdirSync(framesDir, { recursive: true });
  run([
    "-y", "-hide_banner", "-loglevel", "error", "-i", desktop,
    "-vf", `fps=${FRAME_RATE},scale=${FRAME_WIDTH}:-2`, "-c:v", "libwebp", "-quality", "70", "-start_number", "1",
    path.join(framesDir, "f%04d.webp"),
  ], "story frame extraction");
  const frameFiles = readdirSync(framesDir).filter((name) => /^f\d{4}\.webp$/.test(name)).sort();
  if (!frameFiles.length) throw new Error("Story frame extraction produced no frames.");
  const frameBytes = frameFiles.reduce((sum, name) => sum + statSync(path.join(framesDir, name)).size, 0);
  run([
    "-y", "-hide_banner", "-loglevel", "error", "-i", desktop,
    "-vf", "scale=854:-2", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-g", "8", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    path.join(outputDir, "story-mobile.mp4"),
  ], "mobile story encode");

  const posterSources = [
    [0, clips[0], 0.5], [1, clips[2], 0.5], [2, clips[2], 0.92],
    [3, clips[4], 0.5], [4, clips[4], 0.92], [5, clips[6], 0.5],
  ];
  for (const [index, clip, fraction] of posterSources) {
    run([
      "-y", "-hide_banner", "-loglevel", "error", "-ss", String((TRIM_START[clip.id] ?? 0) + clip.duration * fraction), "-i", clip.file,
      "-frames:v", "1", "-vf", "scale=1280:-2", "-c:v", "libwebp", "-quality", "80",
      path.join(outputDir, `poster-${index + 1}.webp`),
    ], `poster-${index + 1} generation`);
  }

  // Each join overlaps by XFADE seconds; a clip boundary sits in the middle of its crossfade.
  const sceneOf = { projector: 1, bridgeA: 1, filmstrip: 2, bridgeB: 2, reel: 4, bridgeC: 4, marquee: 6 };
  const total = clips.reduce((sum, clip) => sum + clip.duration, 0) - XFADE * (clips.length - 1);
  let joinAt = 0;
  const bounds = [0];
  clips.slice(0, -1).forEach((clip) => { joinAt += clip.duration - XFADE; bounds.push(joinAt + XFADE / 2); });
  bounds.push(total);
  const timeline = {
    total: Number(total.toFixed(3)),
    frames: {
      count: frameFiles.length,
      fps: FRAME_RATE,
      width: FRAME_WIDTH,
      height: FRAME_HEIGHT,
      pattern: "/media/story/frames/f{0000}.webp",
    },
    clips: clips.map(({ id }, i) => {
      const start = Number(bounds[i].toFixed(3));
      const end = Number(bounds[i + 1].toFixed(3));
      return {
        id,
        scene: sceneOf[id],
        start,
        end,
        startFrame: Math.min(frameFiles.length, Math.max(1, Math.round(start * FRAME_RATE) + 1)),
        endFrame: Math.min(frameFiles.length, Math.max(1, Math.round(end * FRAME_RATE) + 1)),
      };
    }),
  };
  writeFileSync(path.join(outputDir, "timeline.json"), `${JSON.stringify(timeline, null, 2)}\n`);
  console.log(`Built ${path.relative(root, outputDir)} from ${clips.length} source clips (${timeline.total.toFixed(2)}s).`);
  console.log(`Extracted ${frameFiles.length} frames (${(frameBytes / (1024 * 1024)).toFixed(2)} MiB total).`);
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
