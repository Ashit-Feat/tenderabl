# Preview content review

This is an internal build record. Do not serve this document or the release-review source files as website assets.

## Basis and status

Reviewed the seven content pages against `website_brief_v1.2.md`, especially Sections 5–11, the connected illustrations in Section 12, and Appendix B. The user's instruction to **use the brief as written** authorises the complete preview. It does not establish actual product availability, brand/publication rights, final legal approval or live enquiry delivery.

This review checks content coverage and consistency in the implementation. Browser verification, automated checks and actual delivery-test status are recorded separately in `verification.md` and the handoff. No procurement product, external integration or model-provider arrangement was independently verified for this content review.

## Route inventory and substantive coverage

| Route             | Coverage in the preview                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`               | Shared proposition, buyer audience, intended outcomes, four value messages, four-verb summary, five connected lifecycle stages, independent disposal, compact role-workspace illustration, evidence review, AI/human-control explanations, organisational/system fit and walkthrough invitation.                                                                                               |
| `/platform`       | All four capability groups, outcome and system/process boundary for each of requisition/estimation, preparation, evaluation/negotiation, award/contracting and post-award. Includes publication/corrigenda, price-opening gates, permitted negotiation, variable contract/ERP sequence, inventory references and execution/closure. Disposal is separate. Six shared capability groups remain. |
| `/workspaces`     | Connected role/case views, four attention categories, all five role examples and inquiries, inquiry/investigation/draft/action distinctions, reviewable AI work and exception states, permissions, and the complete bounded synthetic journey.                                                                                                                                                 |
| `/ai-and-control` | All five AI task examples with decision boundaries, four evidence-to-decision steps, reused evidence illustration, six accountability controls, calculation rules, qualitative AI-quality measurement and AI/data-handling discussion. The full companion journey stays on Workspaces.                                                                                                         |
| `/public-sector`  | Six organisational controls, policy-version and tender-context qualifications, all six procurement categories, separate disposal link, ERP/portal responsibilities and broader Indian-enterprise applicability. No government endorsement, legal thresholds or automatic-compliance promise.                                                                                                   |
| `/integrations`   | Three system responsibilities, all six exchange categories with their named examples, adjacent access/method qualification, unconfirmed/failed/confirmed handoff distinctions, and all five deployment/security discussion areas. Uses text names, with no partner-logo strip, completed-connector catalogue or universal hosting menu.                                                        |
| `/get-started`    | All four engagement steps, the three-part configuration/integration/enhancement distinction, all nine FAQs, central launch wording and the high-level-information warning. Only name, work email and organisation are required; role, interests and discussion are optional. The form follows the short introduction before the detailed steps on mobile.                                      |

Supporting routes are `/privacy`, `/terms` and the real not-found response. Legal wording is adapted from the reference Tenderabl website and remains a preview draft until actual entity, processing and retention details are approved. The Terms route is an additional useful supporting page, not a replacement for one of the seven substantive pages.

Platform stable anchors are `requisition-estimation`, `tender-preparation`, `evaluation-negotiation`, `award-contracting`, `post-award`, `disposal` and `shared-capabilities`. The primary request destination remains `/get-started#request-walkthrough`; the integration-specific CTA uses that same destination.

## Shared messaging and Appendix B

| Shared wording                                                                                              | Implementation check                                                                                      |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **AI-powered tender management for procurement teams**                                                      | Central `messaging.descriptor`, used in the hero and footer.                                              |
| **Move complex tenders forward.**                                                                           | Homepage H1 and central headline; metadata reflects the same proposition.                                 |
| **Prepare tenders, evaluate bids, manage approvals and track progress in one workspace.**                   | Central supporting line and homepage hero.                                                                |
| **End-to-end workflow support / From preparation through post-award**                                       | Homepage lifecycle section; expanded in the complete Platform page.                                       |
| **Clear ownership and end-to-end visibility / See what is pending and who needs to act.**                   | Homepage workspace section; expanded in Workspaces.                                                       |
| **AI assistance for tendering / Drafting, bid review and source-backed answers**                            | Homepage AI section and AI & Human Control.                                                               |
| **Human control built in / Approvals, audit trails, transparency**                                          | Homepage control section and AI & Human Control.                                                          |
| **Prepare — with confidence; Evaluate — objectively; Approve — with control; Monitor — through completion** | One shared `workflowSummary` used by Home and Platform; detailed lifecycle remains intact.                |
| **Defined rules govern commercial calculations**                                                            | AI accountability content retains reviewed inputs and approved calculation methods.                       |
| **PEOPLE IN CONTROL. / AI THAT WORKS.**                                                                     | Central footer sign-off, with no competing second slogan.                                                 |
| **Request a Product Walkthrough**                                                                           | Shared primary CTA. The integration page's contextual label does not introduce a separate form or funnel. |

The shorter event wording has not replaced the detailed website copy. Publication remains within Tender Preparation. Post-award, inventory references, disposal, role/case workspaces, inquiry/action boundaries, quality review, organisational fit and deployment responsibilities remain present. No booth-readiness assessment or additional QR funnel has been introduced.

## Connected illustration review

- The Home, Workspaces and AI pages share the invented `DEMO-TND-001` industrial-pump-maintenance tender in technical evaluation. It is not shown as awarded or technically cleared.
- Bidder A's sample finding remains pending human review. Bidder B's unclear scope links to sample page 7. Bidder C has no supporting certificate and receives no invented source citation.
- The case contains two open evidence queries, one pending committee review and a prepared follow-up requiring human review. These are overlapping records within one tender.
- The role/case journey includes explicit opening/back controls, fixed inquiry/source/draft examples, a separately labelled later dispatch snapshot and reset. It has no public chat entry, live AI endpoint, upload, real approval or send operation.
- The later snapshot distinguishes recorded human authorisation and mailbox acceptance from delivery, committee completion, resolved evidence or technical clearance. The unresolved work stays visible.
- Examples are labelled as illustrative/synthetic; labels do not imply that their underlying product capabilities are approved for publication.

## Publication-review mapping

`shared/release.ts` is the internal source for claim gates and operational confirmations. All implemented claim groups currently begin **Needs review**, with no approver or evidence recorded. Approvals must refer to the actual release, and any qualification must appear in the relevant public content. A withheld capability requires removing its dependent wording, visual controls, metadata and navigation; the illustration label is not a workaround.

| Internal release group                | Main public coverage to review                                                                                                                              |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `connected_lifecycle`                 | Home proposition and lifecycle; Platform stages; shared-record language across supporting pages.                                                            |
| `requisition_estimation`              | Requirement checks, historical/inventory references, budgetary enquiries and controlled estimates.                                                          |
| `tender_preparation`                  | Strategy, controlled document pack, review/version/readiness, publication references and changes.                                                           |
| `evidence_review`, `missing_evidence` | Bidder findings, source excerpts, shortfalls, corrections and clarification-required states across Home, Workspaces and AI.                                 |
| `commercial_evaluation`               | Scoring, reviewed commercial inputs, approved arithmetic methods, opening gates and comparison/negotiation boundaries.                                      |
| `committee_controls`                  | Assigned reviewers, committee contributions/sign-offs/dissent, authorisation and approval routing.                                                          |
| `award_records`                       | Recommendation, approval/acceptance, contract assembly and ERP handoff.                                                                                     |
| `post_award_disposal`                 | Milestones, obligations, amendments, performance/exceptions, closure/inventory visibility and independent disposal.                                         |
| `work_inbox`                          | Assignments, waiting work, correspondence, notifications and ownership.                                                                                     |
| `connected_role_case_workspaces`      | Home preview and role/case description, Workspaces views, plus dependent Platform/PSU/Integration language.                                                 |
| `contextual_companion_inquiry`        | Authorised status, policy and source questions, context scope, supported sources and freshness.                                                             |
| `companion_investigation`             | Recorded-blocker analysis, why/next-step explanations and the inquiry illustration.                                                                         |
| `companion_drafting`                  | Draft preparation, reviewable outputs and the follow-up example.                                                                                            |
| `companion_actions`                   | Actual supported actions and permissions, approval/version checks and dispatch/outcome illustrations. Draft approval alone does not approve sending.        |
| `ai_work_visibility`                  | Ready-for-review queue, visible progress, inspectable work product, input/failure states and review continuity.                                             |
| `integrations`                        | Every advertised operation and target system, authorised exchange methods, failure/retry/reconciliation and outcome visibility.                             |
| `deployment_ai_controls`              | Actual application/data/AI architecture, access, retention, provider arrangements and operational responsibilities.                                         |
| `public_sector_fit`                   | Configurable policy/organisation scope, committee framework, category fit and policy-owner validation.                                                      |
| `ai_quality_measurement`              | The actual in-product measurement tool, source/feedback linkage, accepted/corrected/rejected output review, task categories, errors and authorised records. |
| `workspace_role_buyer`                | The buyer's advertised priorities, contribution/clarification visibility and authorised technical-evaluation example.                                       |
| `workspace_role_evaluator`            | Assigned criteria, evidence, unresolved findings and review obligations.                                                                                    |
| `workspace_role_approver`             | Pending decisions, supporting notes, outstanding required reviews and return history.                                                                       |
| `workspace_role_contract_owner`       | Milestones, guarantees, obligations and recorded execution issues.                                                                                          |
| `workspace_role_procurement_leader`   | Authorised portfolio status, ageing, recorded reasons and intervention needs.                                                                               |

The brief's six workspace publication groups map as follows: `workspace_views` → connected role/case workspaces; `workspace_roles` → individual advertised role evidence; `companion_inquiry` → contextual inquiry; `companion_investigation` → investigation; `companion_actions` → separately approved drafting and action operations; `ai_work_visibility` → inspectable user-facing work. Each of Buyer, Evaluator, Approver, Contract owner and Procurement leader needs explicit availability evidence. A general dashboard approval is insufficient.

The actual in-product **AI Accuracy Measurement Tool** has its own pending `ai_quality_measurement` gate, covering source references, reviewer feedback, accepted/corrected/rejected outputs, error categories and authorised measurement records. No accuracy percentage, contractual threshold or measured benefit is advertised.

Operational publication checks remain separate: brand/publication rights; current launch wording; confirmed enquiry owner and mailbox access; sender verification; controlled real-destination delivery; approved legal entity, notice and retention; deployment/indexing configuration. Implementing the preview or adapter does not satisfy those checks.

## Final content audit outcome

- Rechecked the completed Contact content: all four steps, three adaptation groups and nine FAQs are present; launch wording comes from the same central value as the introduction. The detailed engagement steps follow the form in mobile order.
- Connected the homepage to all five Platform anchors, separate disposal, Workspaces, review/accountability, PSU and Integrations. Header/footer navigation also uses dedicated routes. Existing primary walkthrough actions retain the same enquiry destination.
- The release review now requires the five advertised roles individually and the AI-quality tool separately, alongside the other capability groups. No group is treated as approved by preview acceptance.
- No substantive content omission remains against Sections 5–11 or Appendix B in this preview. Remaining publication work concerns verified capability claims, rights, legal/operational details, configured delivery and deployment—not missing marketing pages.
- Keep content approval, real enquiry-delivery verification and browser/automated build verification distinct in the handoff. This source review does not claim that a real enquiry was delivered or that all UI checks passed.

Source scanning of `client/src` and `client/public` found no internal requirement/improvement IDs, source-specification filenames, customer name/endorsement or prohibited absolute claim phrases checked during this review. This is a content scan, not a substitute for the build's public-asset exclusion checks.
