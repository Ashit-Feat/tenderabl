# Full website verification

Reviewed on 16 September 2026 (local time). All seven content pages, Privacy, Website Terms and the 404 are implemented. This record supersedes the earlier homepage-only milestone.

## Automated checks

- `pnpm check`: passed.
- `pnpm test`: 22 tests passed. Covers shared validation, origin/body/type protection, disabled delivery, provider acceptance/rejection/uncertain outcomes, stable retries, shared rate-limit behaviour, protection-store failure, configuration, publication guards, safe metadata, SEO directives and structured data, sitemap policy, compression, HTTP statuses and source-file exclusion. Provider and store dependencies are controlled fakes; these are not real delivery tests.
- `pnpm build`: passed; 10 prerendered preview pages.
- `pnpm verify`: passed; 240 internal links/anchors, unique IDs, one H1 per page, metadata, crawl controls, structured data, sitemap policy, compressed asset delivery, true 404s, redirects, preview boundaries, private-source exclusion and disabled enquiries.
- The final build and verification passed after the direct-fragment hydration fix and client social-metadata update.

## Browser review

Used the actual local browser, including the built server on port 3100.

- Every route checked at 360px, 768px and 1280px widths: no horizontal overflow. At 360px all ten routes had one H1 and no broken image elements.
- Visually reviewed the supporting-page heroes and diagrams on desktop; mobile workspace/source/draft and contact layouts; tablet form and dark control section; desktop contact and footer hierarchy.
- Mobile menu opens, follows the walkthrough link and closes. The form anchor remains below the fixed header. Engagement steps remain available after the form on mobile.
- Workspace journey: opened sample tender; revealed the fixed inquiry; inspected Bidder B's page-7 excerpt, Bidder C's missing-source state and RV-01 pending review; opened the unsent draft; activated the separate later dispatch example with the keyboard; reset to the initial role workspace.
- Dispatch illustration keeps delivery unconfirmed, committee review pending, both evidence queries open and clearance not approved. The draft remains explicitly an earlier unsent snapshot.
- Shared AI evidence review: selected missing-source Bidder C, returned to Bidder B, and opened source/reviewer disclosures with the keyboard. No reviewer decision is saved.
- Direct section navigation focuses its destination and keeps it below the header. A hydration discrepancy in the active section-link attribute was found and fixed: fragments are now applied after hydration. Rechecked the direct workspace fragment in development mode; active link and position correct, no new development warning/error.
- Footer titles are powder blue, 15px on desktop/tablet and 14px on mobile, with 650 weight; links are warm off-white, 13px; descriptor is warm off-white, 14px on desktop. The 17 September palette update below records the selected heading colour.
- Final console inspection found the earlier development hydration warning; the corrected direct-fragment check produced no new warning/error. No unresolved application error was observed in the completed checks.

## Enquiry UI checks without sending

Used `scripts/contact-preview.ts` on loopback port 3102 with built assets, injected memory storage and a fake transport. The harness does not read credentials, connect to Redis or contact Resend. Temporary harness servers/tabs were stopped afterwards.

- Empty submission shows the three required-field errors and focuses the error summary.
- Fictional name, email and organisation pass validation.
- Uncertain outcome preserves the details, disables editing and exposes a stable request reference.
- A subsequent HTTP 429 displays rate-limit guidance while retaining the same uncertain request.
- The following simulated acceptance retains that reference, shows confirmation and replaces the form.
- A separate simulated provider rejection shows failure guidance and keeps entered details editable.
- The ordinary preview remains disabled. No real visitor enquiry or email was submitted.

## Build size and delivery

Browser bundle: approximately 359.2 kB / 108.4 kB gzip. CSS: 102.0 kB / 19.5 kB gzip. Self-hosted Latin variable fonts: approximately 73.1 kB combined. A 1200×630 PNG social card is included, along with font licence notices. These are build measurements, not Lighthouse or field-performance scores.

Prerendered content is available before JavaScript. Fonts, scripts and styles are local assets; analytics remain disabled.

## Feedback carried through the site

- Clear homepage themes 01–04; evidence illustration belongs to Workspaces.
- Balanced AI/control columns without a lone decorative icon.
- Human Control items use distinct access, approval, history and quality-review icons matching the AI column: 23px desktop / 20px mobile, 1.5 stroke, powder blue and shared row spacing. Icons are decorative; headings provide their accessible meaning. Reviewed both columns on desktop and at 390px; typecheck, build and route verification passed.
- Readable secondary ink on light surfaces and warm off-white body text on navy.
- Distinct powder-blue subsection/footer headings and warm off-white body/link text.
- Dedicated supporting-page links, lifecycle deep links and separate disposal coverage.
- Shared synthetic records and explicit boundaries between evidence, AI assistance, human review, preparation and dispatch.

## 17 September: typography palette refinement

Restored the user's preferred powder blue after reviewing the soft-teal alternative on detail pages. The shared `--accent-on-dark: #b6c8dd` token has 10.15:1 contrast on navy `#081b31`. Body copy retains warm off-white `#f5f1ea` (15.40:1); navy/slate remain the text colours on light surfaces. Beige remains in supplied brand assets and background accents. Semantic status colours are retained.

Footer headings and hover states use powder blue; the signoff is off-white, leaving the beige logo as the warm focal point. Footer headings are reduced by 1px to 15px on desktop/tablet and 14px on mobile, retaining their 650 weight and distinction from 13px links. The shared token applies the same hierarchy to homepage AI/control, Platform diagrams, Workspaces companion, AI/accountability and Integrations/deployment sections, including accompanying accent icons. Inactive workspace rail icons and structural connectors retain their muted colour.

The initial hierarchy was reviewed on desktop footer, homepage AI/control, Workspaces and Integrations, plus footer and AI/accountability at 390px. After restoring powder blue and reducing footer headings, visually rechecked the AI/accountability detail section, desktop footer and footer at 390px. The source audit confirmed consistent token use across dark sections, no remaining soft-teal overrides, and the intended footer sizes at each breakpoint. `pnpm build` and `pnpm verify` pass: ten routes and 240 links/anchors. No new functional tests were added for this CSS-only change.

## 17 September: non-visual technical SEO hardening

This pass changes document metadata, crawl controls, structured data, HTTP headers, compression and automated verification only. It does not change page copy, layout, styling or imagery. Three generic labelled controls were given the correct `group` accessibility role; this changes semantics but not rendering.

- Production pages now expose consistent canonical, Open Graph and Twitter metadata, richer indexing directives, and homepage `Organization`/`WebSite` structured data linking the Tenderabl brand to Tenderabl.
- Preview pages remain `noindex, nofollow`, while `robots.txt` permits crawling so compliant search engines can see the page-level directive. Preview builds still emit no sitemap or canonical URL.
- The production sitemap is derived from the canonical route list, uses absolute URLs, excludes the 404 page and omits unverifiable `lastmod` dates.
- Health, API and error responses carry `X-Robots-Tag: noindex, nofollow` in every mode. Static text assets are gzip-compressed when the client supports it.
- Build verification now checks exact canonical/sitemap coverage, social metadata, image dimensions and alternatives, production-only structured data, crawl directives, non-page response headers and compression.

The full format, type-check, test, build and verification gate passes after this change. The generated CSS asset retains the same content hash as the pre-SEO build (`index-DVgCtoDU.css`), confirming that this pass did not alter compiled styling.

## Launch work still requiring real inputs

No deployment, real email delivery, live Redis integration test, Docker/container build, formal accessibility audit or field-performance audit has been performed. Docker is unavailable locally.

The Resend sender/key, explicit controlled test inbox, Redis connection, actual mailbox receipt, proxy/domain setup, registered entity/privacy/retention details and product publication reviews must be completed before public launch. Existing local environment values were preserved; no credentials or publication checks were fabricated.

See `launch-checklist.md` for the concrete sequence and `content-review.md` for the brief coverage and individual publication groups. The local preview stays non-indexable with real delivery disabled.
