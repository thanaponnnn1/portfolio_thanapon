/**
 * .capture/<slug>/*.png → public/images/work/<slug>/*.webp
 * Desktop shots are capped at 1600px wide, phone shots at 780px: that is the
 * largest the case gallery ever renders them, so anything bigger is wasted bytes
 * on a page that must score 85+ on mobile.
 *
 *   node scripts/optimize-images.mjs <slug>
 */
import { mkdir, readdir } from "node:fs/promises";
import sharp from "sharp";

const slug = process.argv[2];
const from = `.capture/${slug}`;
const to = `public/images/work/${slug}`;
await mkdir(to, { recursive: true });

for (const file of await readdir(from)) {
  if (!file.endsWith(".png")) continue;
  const input = sharp(`${from}/${file}`);
  const { width = 0 } = await input.metadata();
  const maxWidth = file.includes("mobile") || width <= 800 ? 780 : 1600;
  const out = `${to}/${file.replace(/\.png$/, ".webp")}`;
  await input.resize({ width: Math.min(width, maxWidth), withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
  console.log("wrote", out);
}
