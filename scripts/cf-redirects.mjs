/**
 * Cloudflare Workers static assets do not read vercel.json. This turns its explicit
 * rewrites into dist/_redirects "200" rules, so /blog/<slug> serves the prerendered
 * post shell (dist/blog/<slug>/index.html) exactly as Vercel does. The catch-all SPA
 * rewrite is handled by `not_found_handling` in wrangler.jsonc instead.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { rewrites = [] } = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));

const lines = rewrites
  .filter((r) => !/[()*]/.test(r.source))
  .map((r) => `${r.source} ${r.destination} 200`);

writeFileSync(join(ROOT, 'dist', '_redirects'), lines.join('\n') + '\n');
console.log(`cf-redirects: wrote ${lines.length} rules to dist/_redirects`);
