#!/usr/bin/env node
/**
 * Resize every photo the public pages show into small WebP copies.
 *
 * The Sheet links to full-size Drive originals (some over 3 MB each), and a
 * static host can't resize on request. This downloads each one once, writes a
 * few widths to public/photos/, and records them in content/photos.json for
 * src/lib/photos.ts to read.
 *
 * A photo that can't be fetched is skipped with a warning: the page falls back
 * to loading it straight from Drive, so one bad link never blocks a deploy.
 */
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = path.join(ROOT, "public");
const OUT = path.join(PUBLIC, "photos");
const MANIFEST = path.join(ROOT, "content", "photos.json");
const WIDTHS = [240, 480, 720, 960, 1600];

const read = (file) => fs.readFile(path.join(ROOT, file), "utf8");
const listDir = async (dir) =>
  (await fs.readdir(path.join(PUBLIC, dir)))
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .map((f) => `/${dir}/${f}`);

const sheets = (
  await Promise.all(["content/projects.csv", "content/departments.csv"].map(read))
).join("\n");
const driveIds = [...sheets.matchAll(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/g)].map(
  (m) => m[1],
);

const sources = new Set([
  "/hero-collage.jpg",
  "/brand/dreagle-mark.png",
  "/brand/dreagle-mark-white.png",
  "/brand/celadon-wordmark-white.png",
  ...(await Promise.all(["about", "ayi", "celazine", "covers", "departments"].map(listDir))).flat(),
  ...driveIds.map((id) => `drive:${id}`),
]);

async function load(source) {
  if (!source.startsWith("drive:")) return fs.readFile(path.join(PUBLIC, source));
  const res = await fetch(`https://lh3.googleusercontent.com/d/${source.slice(6)}=w1600-rw`, {
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) {
    throw new Error(`HTTP ${res.status} ${res.headers.get("content-type")}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });

const manifest = {};
let bytes = 0;

async function build(source) {
  const input = await load(source);
  const { width, height } = (await sharp(input).rotate().toBuffer({ resolveWithObject: true }))
    .info;
  const hash = crypto.createHash("sha256").update(input).digest("hex").slice(0, 10);
  const cap = Math.min(
    width,
    source.startsWith("/brand/") ? 480 : source.startsWith("/ayi/") ? 700 : 1600,
  );
  const widths = [...new Set([...WIDTHS.filter((w) => w < cap), cap])];

  const variants = await Promise.all(
    widths.map(async (w) => {
      const name = `${hash}-${w}.webp`;
      const file = await sharp(input)
        .rotate()
        .resize(w)
        .webp({ quality: 74, alphaQuality: 90 })
        .toBuffer();
      await fs.writeFile(path.join(OUT, name), file);
      bytes += file.length;
      return [`/photos/${name}`, w];
    }),
  );
  manifest[source] = { width, height, variants };
}

const queue = [...sources];
let skipped = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let source; (source = queue.shift());) {
      try {
        await build(source);
      } catch (err) {
        skipped++;
        console.warn(`! ${source}: ${err.message} — using the original`);
      }
    }
  }),
);

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
console.log(
  `✓ ${Object.keys(manifest).length} photos, ${(bytes / 1e6).toFixed(1)} MB in all sizes${skipped ? `, ${skipped} skipped` : ""}`,
);
