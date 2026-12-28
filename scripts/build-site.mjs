#!/usr/bin/env node
/**
 * Build one half of the site.
 *
 *   node scripts/build-site.mjs public   -> out/            (Worker celadon-site)
 *   node scripts/build-site.mjs portal   -> worker/portal/  (Worker celadon-internal-gate)
 *
 * The public site is served to anyone who asks, so nothing under /internal may
 * ever be in out/. The gate Worker carries the portal's files itself and only
 * hands them out after sign-in.
 *
 * The portal build is self-contained (its scripts load from /internal/_next),
 * so the two halves can be deployed at different times without breaking each
 * other.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = process.argv[2];
if (target !== "public" && target !== "portal") {
  console.error("Usage: node scripts/build-site.mjs <public|portal>");
  process.exit(1);
}

const OUT = path.join(ROOT, "out");
if (target === "public") {
  const photos = spawnSync("node", ["scripts/build-photos.mjs"], { cwd: ROOT, stdio: "inherit" });
  if (photos.status !== 0) process.exit(photos.status ?? 1);
}

const run = spawnSync("npx", ["next", "build", "--webpack"], {
  cwd: ROOT,
  stdio: "inherit",
  env: { ...process.env, SITE_TARGET: target },
});
if (run.status !== 0) process.exit(run.status ?? 1);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

if (target === "portal") {
  const dest = path.join(ROOT, "worker", "portal");
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });
  fs.cpSync(path.join(OUT, "internal"), path.join(dest, "internal"), { recursive: true });
  fs.cpSync(path.join(OUT, "_next"), path.join(dest, "internal", "_next"), { recursive: true });
  fs.cpSync(path.join(OUT, "404.html"), path.join(dest, "internal", "404.html"));
  // Art and type for the sign-in screen, the only files served signed out.
  fs.cpSync(path.join(ROOT, "worker", "gate"), path.join(dest, "internal", "__gate"), {
    recursive: true,
  });
  console.log(`✓ worker/portal  (${walk(dest).length} files)`);
} else {
  fs.rmSync(path.join(OUT, "internal"), { recursive: true, force: true });
  fs.rmSync(path.join(OUT, "_next/static/chunks/app/internal"), { recursive: true, force: true });

  // Fail the deploy rather than publish members' details by accident.
  // The org's own inbox is the public contact address, so it's allowed.
  const memberEmail = /(?<!celadon\.college\.org)@student\.ateneo\.edu/;
  const leaks = walk(OUT)
    .filter((f) => /\.(html|txt|js|json|css|xml)$/.test(f))
    .filter((f) => memberEmail.test(fs.readFileSync(f, "utf8")));
  if (leaks.length > 0) {
    console.error("Members' email addresses found in the public build:");
    for (const f of leaks) console.error(`  ${path.relative(ROOT, f)}`);
    process.exit(1);
  }
  console.log("✓ out/  (portal left out, no member emails)");
}
