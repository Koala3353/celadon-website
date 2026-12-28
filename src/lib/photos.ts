import fs from "node:fs";
import path from "node:path";
import { asset } from "@/lib/asset";

/** Everything `<Photo>` needs, as plain data so client components can take it. */
export interface PhotoSource {
  src: string;
  srcSet?: string;
  width?: number;
  height?: number;
}

type Manifest = Record<string, { width: number; height: number; variants: [string, number][] }>;

let manifest: Manifest | null = null;

/** Written by scripts/build-photos.mjs. Absent on a fresh checkout, in which
 * case every photo simply loads its original. */
function load(): Manifest {
  if (manifest) return manifest;
  const file = path.join(process.cwd(), "content", "photos.json");
  manifest = fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as Manifest) : {};
  return manifest;
}

/** Look up the resized copies of a /public path or a Drive image URL. */
export function photo(source: string): PhotoSource {
  const drive = source.match(/lh3\.googleusercontent\.com\/d\/([\w-]+)/);
  const entry = load()[drive ? `drive:${drive[1]}` : source];
  if (!entry) return { src: source.startsWith("/") ? asset(source) : source };
  return {
    src: asset(entry.variants[entry.variants.length - 1][0]),
    srcSet: entry.variants.map(([url, w]) => `${asset(url)} ${w}w`).join(", "),
    width: entry.width,
    height: entry.height,
  };
}
