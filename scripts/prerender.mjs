// Bakes the app's rendered markup into dist/index.html.
//
// The site is a client-rendered SPA, so the shipped HTML was an empty
// <div id="root">. Google executes JS and could see the content, but LinkedIn,
// Slack and Bing's crawler largely cannot — which matters for a portfolio whose
// whole job is being shared. This runs after `vite build`, renders <App /> to a
// string via an SSR bundle, and injects it into the root div.
//
// It is build-time only: no browser, no extra runtime dependency, nothing shipped.

import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { build } from 'vite';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ssrOut = resolve(root, '.ssr-tmp');
const indexPath = resolve(dist, 'index.html');

const ROOT_DIV = '<div id="root"></div>';

async function main() {
  // 1. Build an SSR bundle of the server entry. Vite strips the CSS imports.
  await build({
    root,
    logLevel: 'error',
    build: {
      ssr: resolve(root, 'src/entry-server.tsx'),
      outDir: ssrOut,
      emptyOutDir: true,
      copyPublicDir: false,
    },
  });

  // 2. Render the app to a string.
  const { render } = await import(resolve(ssrOut, 'entry-server.js'));
  const html = render();
  if (!html || html.length < 1000) {
    throw new Error(`Prerender produced suspiciously little markup (${html?.length ?? 0} chars)`);
  }

  // 3. Inject it into the built index.html.
  const template = await readFile(indexPath, 'utf8');
  if (!template.includes(ROOT_DIV)) {
    throw new Error(`Could not find ${ROOT_DIV} in dist/index.html`);
  }
  const out = template.replace(ROOT_DIV, `<div id="root">${html}</div>`);
  await writeFile(indexPath, out);

  await rm(ssrOut, { recursive: true, force: true });

  const before = Buffer.byteLength(template);
  const after = Buffer.byteLength(out);
  console.log(`prerender: dist/index.html ${before} B -> ${after} B (+${after - before} B of markup)`);
}

main().catch(async (err) => {
  await rm(ssrOut, { recursive: true, force: true });
  console.error('prerender failed:', err);
  process.exit(1);
});
