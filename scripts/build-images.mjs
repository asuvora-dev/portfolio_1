// Reads the full-size originals in public/images and public/watermarks and
// emits small WebP copies into public/generated/. Run via
// `npm run build:images` (also wired into prebuild/prestart).
//
// The originals stay the source of truth: the pages only ever request the
// generated copies, so a new project needs one PNG in public/images and an
// entry in src/app/data/projects.data.ts.

import { mkdir, readFile } from "node:fs/promises";
import { basename, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");
const OUT = join(PUBLIC, "generated");

// Widths are roughly 1x and 2x of the largest size each image is shown at.
const JOBS = [
  { files: ["images/my_photo-sail.jpg"], widths: [400, 800], quality: 80 },
  {
    files: ["watermarks/sailboat-ink-12.png", "watermarks/sailboat-cream-18.png"],
    widths: [700],
    quality: 80,
  },
];

async function projectImages() {
  const data = await readFile(join(ROOT, "src/app/data/projects.data.ts"), "utf8");
  return [...data.matchAll(/file: ["']([^"']+)["']/g)].map((match) => `images/${match[1]}`);
}

async function main() {
  await mkdir(OUT, { recursive: true });

  const jobs = [...JOBS, { files: await projectImages(), widths: [480, 960], quality: 80 }];

  let count = 0;
  for (const { files, widths, quality } of jobs) {
    for (const file of files) {
      for (const width of widths) {
        const name = basename(file, extname(file));
        await sharp(join(PUBLIC, file))
          .resize({ width })
          .webp({ quality })
          .toFile(join(OUT, `${name}-${width}.webp`));
        count += 1;
      }
    }
  }

  console.log(`[build-images] wrote ${count} files to public/generated`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
