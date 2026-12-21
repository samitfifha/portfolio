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
// Images already narrower than a cap are encoded at their own size, never upscaled.
// Outputs newer than their source are skipped; delete them to force a re-encode.
//
// Requires cwebp (brew install webp). Run after adding or replacing a
// screenshot, then point src/data/projects.ts at the .webp path.

import { readdir, mkdir, stat, open } from 'node:fs/promises';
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

// PNG stores its width as a big-endian uint32 at byte 16 of the IHDR chunk.
async function pngWidth(file) {
  const fh = await open(file);
  try {
    const buf = Buffer.alloc(4);
    await fh.read(buf, 0, 4, 16);
    return buf.readUInt32BE(0);
  } finally {
    await fh.close();
  }
}

const mtime = (f) => stat(f).then((s) => s.mtimeMs, () => 0);

async function main() {
  try {
    await run('cwebp', ['-version']);
  } catch {
    console.error('cwebp not found. Install it with: brew install webp');
    process.exit(1);
  }

  await mkdir(outDir, { recursive: true });
  const files = (await readdir(srcDir)).filter((f) => /\.png$/i.test(f)).sort();
  if (!files.length) {
    console.error(`No source images in ${srcDir}`);
    process.exit(1);
  }

  let srcTotal = 0;
  let outTotal = 0;

  for (const file of files) {
    const name = basename(file, extname(file));
    const src = resolve(srcDir, file);
    const outs = VARIANTS.map((v) => resolve(outDir, `${name}${v.suffix}.webp`));
    const srcTime = await mtime(src);
    if ((await Promise.all(outs.map(mtime))).every((t) => t > srcTime)) continue;

    const srcWidth = await pngWidth(src);
    const sizes = [];
    for (const [i, { width, quality }] of VARIANTS.entries()) {
      const resize = srcWidth > width ? ['-resize', String(width), '0'] : [];
      await run('cwebp', ['-quiet', '-q', String(quality), '-m', '6', '-metadata', 'none', ...resize, src, '-o', outs[i]]);
      sizes.push((await stat(outs[i])).size);
    }

    const srcSize = (await stat(src)).size;
    srcTotal += srcSize;
    outTotal += sizes.reduce((a, b) => a + b, 0);
    console.log(
      `${name.padEnd(30)} ${kb(srcSize).padStart(8)} -> ${kb(sizes[0]).padStart(8)} + ${kb(sizes[1]).padStart(7)} thumb`,
    );
  }

  if (!srcTotal) return console.log('All screenshots up to date.');
  console.log(`\nre-encoded: ${kb(srcTotal)} -> ${kb(outTotal)} (${Math.round((1 - outTotal / srcTotal) * 100)}% smaller)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
