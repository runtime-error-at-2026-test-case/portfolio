// Derives the 1200×630 social preview image from the owner-supplied public/images/og.jpg (Day 6).
// No new imagery is created: it is a crop + resize of the owner's photo.
// Uses sharp, which is already installed with Astro (no new dependency).
// Usage: node scripts/make-og.mjs   -> public/images/og-1200x630.jpg
import sharp from 'sharp';
import path from 'node:path';
import { statSync } from 'node:fs';

const src = path.resolve('public/images/og.jpg');
const out = path.resolve('public/images/og-1200x630.jpg');
const W = 1200, H = 630;

const { width, height } = await sharp(src).rotate().metadata();
// Full-width band at the 1200:630 ratio. The subject sits in the centre of a portrait photo with the
// face about 42% down, so the band starts at 27% of the height: head and shoulders with headroom.
const bandH = Math.round(width * (H / W));
const top = Math.min(Math.max(0, Math.round(height * 0.27)), height - bandH);

await sharp(src)
  .rotate()
  .extract({ left: 0, top, width, height: bandH })
  .resize(W, H)
  .jpeg({ quality: 82, mozjpeg: true, progressive: true }) // sharp strips EXIF/GPS by default
  .toFile(out);

console.log(`og: ${width}×${height} -> crop top=${top} h=${bandH} -> ${W}×${H}, ${(statSync(out).size / 1024).toFixed(0)} KB`);
