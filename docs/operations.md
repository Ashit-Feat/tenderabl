# Operations runbook — Tenderabl website on IIS

Source of truth for day-to-day running. Internal file, never served publicly
(`server/app.ts` blocks `.md` routes).

## 1. Architecture in 30 seconds

- Node + Express app (`server/`), SMTP mail via `nodemailer` (`server/contact.ts`).
- IIS does **not** run Node. IIS is a reverse proxy (ARR + URL Rewrite) to
  `http://127.0.0.1:3010`, where PM2 keeps `node dist/index.js` alive.
- No Redis. Rate-limit/retry state lives in a process-memory store
  (`server/contact-store.ts` → `createContactStore()`). Keep PM2 at
  `instances: 1` — memory is not shared between processes and resets on restart.

## 2. Everyday commands

All from project root. PM2 commands must run in the **same shell identity**
as the PM2 daemon (if `pm2` alone throws `EPERM \\.\pipe\rpc.sock`, open
PowerShell **as Administrator** instead).

```powershell
# Start / restart / inspect
pm2 start ecosystem.config.cjs --env production
pm2 restart tenderabl-website --update-env   # --update-env is required to pick up env edits
pm2 log tenderabl-website --lines 50 --nostream
pm2 save

# Backend listening?
Test-NetConnection 127.0.0.1 -Port 3010     # TcpTestSucceeded must be True

# Through IIS?
Invoke-RestMethod https://tenderabl.featsystems.ai/health
Invoke-RestMethod https://tenderabl.featsystems.ai/api/contact-config
Get-Content dist/release.json                # {"mode":"preview"} must match runtime SITE_MODE
```

## 3. Environment cheat sheet

`ecosystem.config.cjs` (`env` + `env_production`) is what PM2 actually uses.
`.env` is a fallback (dotenv never overrides vars PM2 already set).
`SMTP_PASS` lives in `.env` only — never commit it.

| Var | Preview value | Notes |
|---|---|---|
| `SITE_MODE` | `preview` | `production` refuses to boot until §6 gates are filled |
| `PORT` / `HOST` | `3010` / `127.0.0.1` | Must match `web.config` rewrite URL; IIS owns 80/443 |
| `TRUST_PROXY_HOPS` | `1` | IIS is one proxy hop; `0` breaks per-IP rate limits |
| `CONTACT_ALLOWED_ORIGIN` | `https://tenderabl.featsystems.ai` | Exact, no trailing slash; must equal `canonicalOrigin` in prod |
| `CONTACT_FROM_EMAIL` | verified sender | Must be a real mailbox on the SMTP host |
| `CONTACT_TEST_TO_EMAIL` | your inbox | Preview mail goes **here**, never to visitors |
| `SMTP_HOST` / `SMTP_PORT` | `mail.featsystems.com` / `587` | `secure` auto = `port === 465` |
| `SMTP_USER` / `SMTP_PASS` | mailbox + password | `535 5.7.8` = wrong password or SMTP AUTH disabled |

## 4. Rebuild + redeploy (no pnpm needed)

`pnpm` is not installed on the server; binaries in `node_modules/.bin` suffice.
`SITE_MODE` must be set for every step that reads config.

```powershell
$env:SITE_MODE='preview'
./node_modules/.bin/tsx scripts/check-release.ts
./node_modules/.bin/vite build
cd client; ../node_modules/.bin/vite build --ssr src/entry-server.tsx --outDir ../dist/render; cd ..
$env:SITE_MODE='preview'; ./node_modules/.bin/tsx scripts/prerender.ts
./node_modules/.bin/esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outfile=dist/index.js
Copy-Item ./client/public/web.config ./dist/public/web.config -Force   # vite wipes dist/public every build
$env:SITE_MODE='preview'; ./node_modules/.bin/tsx scripts/verify-build.ts
pm2 restart tenderabl-website --update-env   # admin shell
```

`prerender.ts` can only run on **fresh** `vite build` output — re-running it
fails with `Missing page content` because placeholders are already replaced.

## 5. robots.txt — the file you asked about

**Source of truth:** `robotsText()` in `shared/seo.ts` (lines ~46-51).

| Mode | Content | Meaning |
|---|---|---|
| preview | `LinkedInBot: Allow /`, everyone else `Disallow: /` | Link previews work, search stays out |
| production | `Allow: /` + sitemap | Full indexing |

It is written to `dist/public/robots.txt` by `scripts/prerender.ts` during
build, and served from disk (no restart needed to pick up changes).

**Quick edit without a full rebuild** (what we did for LinkedIn):
1. Edit `robotsText()` in `shared/seo.ts` so the next build keeps it.
2. Mirror the exact text into `dist/public/robots.txt` by hand.
3. Run `scripts/verify-build.ts` — it asserts the file equals `robotsText()`.
4. Re-scrape in [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
   (it fetches fresh on demand; retry once if the old error lingers).
5. `noindex` meta/headers do **not** block LinkedIn previews — only
   `robots.txt` does. Don't remove `noindex` until §6 is done.

To allow another preview bot (e.g. `Twitterbot`, `facebookexternalhit`),
add a `User-agent: <bot>\nAllow: /` stanza above the wildcard block.

## 6. Going production (indexing on) — all four required

`SITE_MODE=production` crashes on purpose until every gate passes
(`server/config.ts` → `assertRelease`):

1. `shared/site-config.ts`: real `legalEntityName`, `privacy.effectiveDate`
   (`YYYY-MM-DD`) + `retentionSummary` + `approved: true`,
   `launch.indexingEnabled: true`, `canonicalOrigin` === deployed origin.
2. `shared/release.ts`: all 25 `releaseReview` groups `Approved` (+ approver,
   evidence); all 5 `operationalReview` flags `true` (only after a real
   test mail was received).
3. Rebuild with `$env:SITE_MODE='production'` and restart PM2.
4. Verify: `/robots.txt` shows `Allow`, pages show `index, follow`, no
   `X-Robots-Tag` on `/`; submit sitemap in Search Console.

## 7. Symptom → cause table

| Symptom | Cause | Fix |
|---|---|---|
| IIS `404.0 StaticFile`, path `dist\public\api\...` | No/s
...[truncated 1583 chars]