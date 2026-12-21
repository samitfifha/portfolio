import { renderToString } from 'react-dom/server';
import App from './App';

/**
 * Build-time only. `scripts/prerender.mjs` calls this to bake the rendered
 * markup into dist/index.html, so crawlers that don't run JS (LinkedIn, Slack,
 * Bing) get the real content instead of an empty <div id="root">.
 */
export function render(): string {
  return renderToString(<App />);
}
