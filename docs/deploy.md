# Deploying

## Cloudflare (live)

- URL: https://aditya.08quant.workers.dev (Cloudflare Workers free plan, static assets only, no Worker script)
- Config: `wrangler.jsonc`. `dist/` is served as static assets with SPA fallback (`not_found_handling: single-page-application`).
- `scripts/cf-redirects.mjs` turns the explicit rewrites in `vercel.json` into `dist/_redirects` 200 rules, so `/blog/<slug>` and `/furrow` serve their prerendered shells the same way Vercel does. Add new posts to `vercel.json` as before; the Cloudflare rules follow.
- Redeploy: `npm run deploy:cf` (builds, writes `_redirects`, runs `wrangler deploy`). Needs `wrangler login` on the machine.
- Environment variables: none. The site is fully static.

## Other hosts

- Vercel: project `aditya`, config in `vercel.json`. Custom domains `adibuilds.in` (307 to `www.adibuilds.in`) and `www.adibuilds.in` still point at Vercel; moving them to Cloudflare is a separate DNS change.
- Railway: `railway.json` (`npm run start` serves `dist/` with `serve`).
