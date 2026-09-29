# Tenderabl website — high-level plan

**Status: All website pages and the enquiry implementation are complete locally. Verification is recorded in `verification.md`; publication setup and owner approvals remain.**

The website helps Indian PSU and enterprise procurement teams understand Tenderabl and **request a product walkthrough**. Visitors are expected mainly from events and sales outreach, with launch targeted 6–8 weeks after the initial brief. The full v1.2 brief remains the content source; the user approved using it as written for the preview.

1. **Build the complete site — done.** Home, Platform, Workspaces & AI Companion, AI & Human Control, For Indian PSUs, Integrations & Deployment, and Implementation & Contact; plus draft Privacy, Website Terms and a useful 404. Navigation and contextual links now use dedicated pages.
2. **Make the product tangible — done.** Shared synthetic tender records power the compact homepage, evidence review and full role-to-case journey. Illustrations distinguish preparation, human review, dispatch and unresolved work. No live AI, procurement actions or customer material is used.
3. **Implement enquiries — done; live delivery pending.** Minimal fields, server validation, abuse protection, retry handling and Resend delivery are implemented. The default preview keeps submissions disabled. A local mock harness supports review without sending email.
4. **Review and verify — implementation review complete; see the verification record.** The brief's substantive coverage and shared messaging are checked in `content-review.md`. Automated and desktop/mobile checks are recorded separately. Preview acceptance does not approve every underlying product capability for public claims.
5. **Configure and publish — remaining.** Confirm the 25 capability groups, publication rights and final legal details; configure the verified sender and delivery settings; test an explicit synthetic destination; then complete Railway/domain setup and production checks. Nothing has been deployed or sent to a real inbox yet.

**Stack:** React, TypeScript, React Router, Vite, Tailwind and pnpm, with prerendered pages served by a small Express server. Fonts are self-hosted. Resend handles enquiry email. Redis is required only when delivery is enabled, for shared abuse limits and retry state. Railway is the agreed hosting target; a multi-stage Docker configuration is included.

**Configuration:** Frequently changed or operational values—API key, email addresses, origin, host, port, proxy count and Redis connection—stay in `.env` / Railway variables. Stable brand/company/domain/legal/launch settings, claim-review decisions and form rules stay in `shared/site-config.ts`, `shared/release.ts` and `shared/contact.ts`. Existing local credentials are preserved.

**Confirmed direction:** `tenderabl.com`; Tenderabl company attribution; Tenderabl repository as the legal/privacy baseline; Resend; enquiry ownership at `sales@featsystems.com`; labelled illustrations until product screenshots are approved. The booth assessment remains separate from the website's walkthrough flow.

Next review: browse all pages and the connected examples, then work through the short [launch checklist](launch-checklist.md). Setup and editing instructions are in the [README](../README.md).
