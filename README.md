# Tenderabl website

Complete local website implementation using the reviewed homepage design and [website brief](docs/website_brief_v1.2.md). All seven content pages, legal drafts and the 404 page are built. The workspace and evidence examples use synthetic data and perform no live procurement actions.

The default preview is **non-indexable with enquiries disabled**. Resend delivery and Railway configuration are implemented, but **no real email has been sent and nothing has been deployed**. Product, legal and operational approval remains necessary before public launch.

## Run locally

Requires Node.js 22.12+ and pnpm 10.4.1.

```powershell
if (!(Test-Path .env)) { Copy-Item .env.example .env }
pnpm install --frozen-lockfile
pnpm dev
```

Default address: `http://127.0.0.1:3000`. For the review address, set `$env:PORT = '3100'` before `pnpm dev`, then open `http://localhost:3100`. The local host defaults to loopback. Existing process or Railway variables take precedence over `.env`.

To check and run the built preview:

```powershell
$env:SITE_MODE = 'preview'
$env:CONTACT_ENABLED = 'false'
pnpm check
pnpm test
pnpm build
pnpm verify
pnpm start
```

- `pnpm check`: TypeScript.
- `pnpm test`: automated runtime, enquiry, retry and release checks with controlled dependencies.
- `pnpm build`: release checks, browser/server bundles and prerendered HTML.
- `pnpm verify`: built-route metadata, one H1 per page, links/anchors, assets, HTTP status, public-file boundaries and disabled enquiries. It uses a temporary local server.
- `pnpm start` / `pnpm preview`: serve the existing build. Rebuild after source or build-mode changes.

Actual checks and limitations are recorded in [docs/verification.md](docs/verification.md).

## Pages and interactions

| Route             | Content                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------- |
| `/`               | Home, lifecycle overview, workspace preview and interactive evidence review             |
| `/platform`       | Five lifecycle stages, separate disposal and shared capabilities                        |
| `/workspaces`     | Role/case views, five role examples, companion boundaries and synthetic journey         |
| `/ai-and-control` | AI tasks, evidence-to-decision review, approvals, quality measurement and data handling |
| `/public-sector`  | Indian PSU approval/policy fit, procurement categories and enterprise applicability     |
| `/integrations`   | System responsibilities, exchange scope, handoff outcomes and deployment/security       |
| `/get-started`    | Walkthrough form, engagement steps, adaptation scope and FAQs                           |
| `/privacy`        | Draft Privacy Notice reflecting the configured enquiry mode                             |
| `/terms`          | Draft Website Terms                                                                     |
| `/404`            | Not-found page; unknown routes also return HTTP 404                                     |

Header, footer and homepage links lead to the dedicated pages and their anchors. All walkthrough CTAs use `/get-started#request-walkthrough`. The workspace example includes opening/back, inquiry/source/draft, a separately labelled later dispatch snapshot and reset. Those controls never call an AI provider or send a message.

## Edit locations

| Change                                                   | File or directory                                                                                           |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Page copy/layout                                         | `client/src/pages/`                                                                                         |
| Descriptor, CTA, navigation, metadata and launch wording | `client/src/content/site.ts`                                                                                |
| Synthetic records and role examples                      | `client/src/content/fixtures.ts`, `client/src/content/workspace-example.ts`                                 |
| Shared header/footer and page sections                   | `client/src/components/`                                                                                    |
| Reviewed homepage styling                                | `client/src/index.css`                                                                                      |
| Supporting-page styling                                  | `client/src/pages.css`, `client/src/platform-ai.css`, `client/src/workspaces.css`, `client/src/contact.css` |
| Privacy/terms wording                                    | `client/src/content/legal.ts`, `client/src/pages/Legal.tsx`                                                 |
| Stable company/domain/privacy/launch/analytics settings  | `shared/site-config.ts`                                                                                     |
| Internal capability and operational approvals            | `shared/release.ts`                                                                                         |
| Stable form fields, limits and validation                | `shared/contact.ts`                                                                                         |
| Enquiry transport, retry store and server behaviour      | `server/`                                                                                                   |

Only selected logos in `client/public/brand` and generated website assets are served. The brief, original artwork, event references, internal review documents, server source and `.env` are not public assets.

## Operational configuration and stable constants

Use `.env.example` as the operational template; keep real values in the ignored `.env` locally and Railway service variables when deployed. Never put credentials in `VITE_*` variables or client code.

| Operational setting            | Purpose                                                                                         |
| ------------------------------ | ----------------------------------------------------------------------------------------------- |
| `SITE_MODE`                    | `preview` or `production`; missing/invalid values use preview. Changing it requires a rebuild.  |
| `PORT`, `HOST`                 | Listener configuration. Railway supplies its port; deployment binds to `0.0.0.0`.               |
| `TRUST_PROXY_HOPS`             | Confirmed number of trusted proxy hops on the actual request path.                              |
| `CONTACT_ENABLED`              | Delivery switch; defaults off.                                                                  |
| `CONTACT_TO_EMAIL`             | Public enquiry address and production recipient; agreed owner is `sales@featsystems.com`.       |
| `PRIVACY_CONTACT_EMAIL`        | Public privacy-contact address.                                                                 |
| `CONTACT_FROM_EMAIL`           | Plain sender email address on the verified Resend domain.                                       |
| `CONTACT_ALLOWED_ORIGIN`       | Exact browser origin, including local port when applicable; no wildcard.                        |
| `CONTACT_TEST_TO_EMAIL`        | Explicit recipient for synthetic preview delivery tests only.                                   |
| `RESEND_API_KEY`               | Server-only sending credential.                                                                 |
| `CONTACT_RATE_LIMIT_STORE_URL` | Shared Redis connection for abuse counters and retry state; required only for enabled delivery. |

Stable branding, canonical domain, company/legal details, launch/analytics choices, claim reviews and fixed form limits stay in source constants. They need no duplicate Railway variables. The browser receives only enabled/test-mode flags and validated public contact/privacy addresses from `/api/contact-config`.

## Enquiry behaviour and safe UI testing

Only name, work email and organisation are required. The server validates requests, checks the exact origin, applies shared abuse limits and preserves a request reference across retries. Unknown outcomes remain distinct from acceptance; provider acceptance is not proof of inbox delivery. Redis holds bounded counters and retry digests/status, not enquiry text. Missing configuration disables preview delivery; store failures prevent sending.

For **simulated UI review without Resend, Redis or real credentials**, build the preview and run:

```powershell
pnpm exec tsx scripts/contact-preview.ts --scenario=retry
```

Open `http://localhost:3102/get-started#request-walkthrough` and use fictional details. Scenarios are `retry`, `accepted`, `failure` and `rate-limit`; restart the harness to change scenario or reset its memory. The retry scenario shows an uncertain outcome, a limited retry and eventual simulated acceptance. The harness injects an in-memory store and fake transport. It does not read local credentials, connect to Redis or send email, and it is not a deployment command or evidence of real delivery.

A **real synthetic delivery test** is a separate owner-controlled step: keep preview mode, explicitly enable delivery, and configure a verified sender/API key, exact preview origin, Redis and a designated `CONTACT_TEST_TO_EMAIL`. Preview delivery uses that explicit test inbox, never the production recipient as a fallback. Confirm inbox receipt before recording the delivery check as passed. Disable general preview delivery afterwards.

## Release and Railway

`railway.json` uses the checked-in multi-stage `Dockerfile`, starts `node dist/index.js` and checks `/health`. The Docker build installs pinned dependencies and runs `pnpm build`; its only build argument is the non-secret `SITE_MODE`. Real email/Redis credentials are runtime variables. The runtime image contains the server bundle, release-mode record, public assets and production dependencies. The `.dockerignore` allowlist excludes briefs, events, docs and `.env` from the build context. Docker is unavailable in the local environment, so the container build and Railway deployment have not been tested.

Preview HTML and headers use `noindex, nofollow`; `robots.txt` leaves crawling available so compliant crawlers can read that directive, while no sitemap or canonical URL is generated. Access control, not `robots.txt`, is required if a preview must be confidential. Production builds require approved stable release/legal settings. Server startup repeats those checks, requires complete enabled delivery configuration and checks `dist/release.json` against `SITE_MODE`. A preview build cannot become production by changing only a runtime variable.

There are 25 required capability-review groups, including each advertised workspace role and the actual AI-quality tool. Record an approver, evidence and any visible qualification in `shared/release.ts`. A withheld feature must be removed from dependent content/illustrations and the required review scope updated deliberately; do not mark it approved merely to pass the gate.

Use [docs/content-review.md](docs/content-review.md) for the content/claim map and [docs/launch-checklist.md](docs/launch-checklist.md) for the remaining publication steps. A successful build alone does not establish public-launch readiness.
#   t e n d e r a b l  
 #   t e n d e r a b l  
 