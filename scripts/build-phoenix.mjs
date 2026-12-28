import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ffmpeg = require("ffmpeg-static");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mediaDir = path.join(root, "public", "media");
const source = path.join(mediaDir, "phoenix.gif");
const animated = path.join(mediaDir, "phoenix.webp");
const still = path.join(mediaDir, "phoenix-still.webp");
const maxAnimatedBytes = 250 * 1024;
const maxStillBytes = 30 * 1024;

function run(args) {
  const result = spawnSync(ffmpeg, args, { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
  if (result.error) throw result.error;
  return result;
}

function fileSize(file) { return existsSync(file) ? statSync(file).size : 0; }

if (!ffmpeg) throw new Error("ffmpeg-static did not provide an ffmpeg executable.");
if (!existsSync(source)) throw new Error("Missing public/media/phoenix.gif.");
mkdirSync(mediaDir, { recursive: true });

const sourceMtime = statSync(source).mtimeMs;
if (existsSync(animated) && existsSync(still) && statSync(animated).mtimeMs >= sourceMtime && statSync(still).mtimeMs >= sourceMtime) {
  console.log(`Phoenix WebPs are current: animated ${fileSize(animated)} bytes, still ${fileSize(still)} bytes.`);
  process.exit(0);
}

const info = run(["-hide_banner", "-i", source]);
const details = `${info.stderr ?? ""}\n${info.stdout ?? ""}`;
const durationMatch = details.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
if (!durationMatch) throw new Error(`Could not read GIF duration:\n${details}`);
const duration = Number(durationMatch[1]) * 3600 + Number(durationMatch[2]) * 60 + Number(durationMatch[3]);

const animatedSettings = [[12, 70], [10, 68], [8, 65], [6, 60], [5, 52], [4, 45]];
let animatedBytes = 0;
for (const [fps, quality] of animatedSettings) {
  const result = run([
    "-y", "-hide_banner", "-loglevel", "error", "-i", source,
    "-vf", `fps=${fps},scale=320:-2:flags=lanczos`, "-an", "-c:v", "libwebp", "-quality", String(quality), "-compression_level", "6", "-preset", "picture", "-loop", "0", animated,
  ]);
  if (result.status !== 0) throw new Error(`Animated phoenix conversion failed:\n${result.stderr}`);
  animatedBytes = fileSize(animated);
  if (animatedBytes <= maxAnimatedBytes) break;
}
if (animatedBytes > maxAnimatedBytes) throw new Error(`Animated phoenix remains over 250 KB after reducing frame rate and quality (${animatedBytes} bytes).`);

let stillBytes = 0;
for (const quality of [82, 70, 58, 45]) {
  const result = run([
    "-y", "-hide_banner", "-loglevel", "error", "-ss", String(duration / 2), "-i", source,
    "-frames:v", "1", "-vf", "scale=320:-2:flags=lanczos", "-an", "-c:v", "libwebp", "-quality", String(quality), "-compression_level", "6", still,
  ]);
  if (result.status !== 0) throw new Error(`Still phoenix conversion failed:\n${result.stderr}`);
  stillBytes = fileSize(still);
  if (stillBytes <= maxStillBytes) break;
}
if (stillBytes > maxStillBytes) throw new Error(`Phoenix still remains over 30 KB after reducing quality (${stillBytes} bytes).`);

console.log(`Phoenix assets ready: phoenix.webp ${animatedBytes} bytes; phoenix-still.webp ${stillBytes} bytes; source GIF ${fileSize(source)} bytes.`);
