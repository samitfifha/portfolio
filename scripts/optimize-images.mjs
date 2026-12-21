// Regenerates the WebP screenshots served from public/screenshots/.
//
//   node scripts/optimize-images.mjs
//
// Sources live in assets/screenshots-src/ (PNG originals, kept in the repo but
// outside public/ so they are never deployed). For each source it writes:
//
//   public/screenshots/<name>.webp         display copy, capped at 1600px wide
//   public/screenshots/<name>-thumb.webp   strip copy, capped at 160px wide
//
// The two sizes come from what the page actually renders: the preview box is
// ~826x516 CSS px at a 1920 viewport (1600 covers it at 2x DPR), and the
// shot-strip buttons are 64x40 (160 covers those at 2x). Previously both used
// the full PNG — a 3486px-wide, 828KB image painted into a 64x40 button.
//
// The `>` in the resize geometry means "only shrink": images already narrower
// than the cap are copied at their own size rather than upscaled.
//
// Requires ImageMagick (brew install imagemagick). Run after adding or
// replacing a screenshot, then point src/data/projects.ts at the .webp path.

import { readdir, mkdir, stat } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, extname, basename } from 'node:path';

const run = promisify(execFile);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = resolve(root, 'assets/screenshots-src');
const outDir = resolve(root, 'public/screenshots');

const VARIANTS = [
  { suffix: '', width: 1600, quality: 82 },
  { suffix: '-thumb', width: 160, quality: 80 },
];

const kb = (n) => `${Math.round(n / 1024)} KB`;

async function main() {
  try {
    await run('magick', ['-version']);
  } catch {
    console.error('ImageMagick not found. Install it with: brew install imagemagick');
    process.exit(1);
  }

  await mkdir(outDir, { recursive: true });
  const files = (await readdir(srcDir)).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
  if (!files.length) {
    console.error(`No source images in ${srcDir}`);
    process.exit(1);
  }

  let srcTotal = 0;
  let outTotal = 0;

  for (const file of files) {
    const name = basename(file, extname(file));
    const src = resolve(srcDir, file);
    const sizes = [];

    for (const { suffix, width, quality } of VARIANTS) {
      const out = resolve(outDir, `${name}${suffix}.webp`);
      await run('magick', [src, '-resize', `${width}x>`, '-quality', String(quality), '-define', 'webp:method=6', '-strip', out]);
      sizes.push((await stat(out)).size);
    }

    const srcSize = (await stat(src)).size;
    srcTotal += srcSize;
    outTotal += sizes.reduce((a, b) => a + b, 0);
    console.log(
      `${name.padEnd(30)} ${kb(srcSize).padStart(8)} -> ${kb(sizes[0]).padStart(8)} + ${kb(sizes[1]).padStart(7)} thumb`,
    );
  }

  console.log(`\n${files.length} images: ${kb(srcTotal)} -> ${kb(outTotal)} (${Math.round((1 - outTotal / srcTotal) * 100)}% smaller)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
