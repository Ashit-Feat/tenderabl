import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  FileCheck2,
  FileSearch,
  FileText,
  FolderOpen,
  History,
  Layers3,
  ListChecks,
  LockKeyhole,
  MessageSquareText,
  Network,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react';
import { PrimaryCTA } from '../components/Layout';
import { WorkspacePreview, EvidenceReview } from '../components/ProductExamples';
import { lifecycle, messaging, workflowSummary } from '../content/site';

const summaryIcons = [FileText, FileSearch, ShieldCheck, ListChecks];
const lifecycleAnchors = [
  'requisition-estimation',
  'tender-preparation',
  'evaluation-negotiation',
  'award-contracting',
  'post-award',
];
const outcomes = [
  {
    icon: FolderOpen,
    title: 'Prepare with context',
    text: 'Bring requisitions, estimates, approved clauses and previous records into tender preparation.',
  },
  {
    icon: FileSearch,
    title: 'Review with evidence',
    text: 'Compare bidder submissions against tender criteria with supporting document references.',
  },
  {
    icon: Workflow,
    title: 'Keep work moving',
    text: 'See what needs your attention, what is waiting on others and which next steps are available.',
  },
];
const workspaceBeats = [
  {
    icon: Users,
    title: 'Your responsibilities',
    text: 'See priorities, pending reviews, deadlines and recorded issues across your authorised work.',
  },
  {
    icon: FolderOpen,
    title: 'The case in context',
    text: 'Open the tender or contract with its tasks, documents, correspondence and decision history.',
  },
  {
    icon: Sparkles,
    title: 'Assistance at the point of work',
    text: 'Ask questions in context, inspect supporting records and prepare the next step for the required review.',
  },
];
const aiTasks = [
  {
    icon: ScanLine,
    title: 'Read procurement documents',
    text: 'Extract and organise information from supported documents, with references back to the source.',
  },
  {
    icon: FileText,
    title: 'Prepare working drafts',
    text: 'Assist with tender sections, approval notes, clarification requests and summaries for review.',
  },
  {
    icon: FileCheck2,
    title: 'Support bid evaluation',
    text: 'Map submitted evidence to criteria and highlight deviations or shortfalls for evaluators.',
  },
  {
    icon: MessageSquareText,
    title: 'Answer with context',
    text: 'Ask about authorised tender status, pending actions and policy references from your workspace.',
  },
];
const controls = [
  {
    icon: LockKeyhole,
    title: 'Role-based access',
    text: 'Restrict information and actions to authorised users.',
  },
  {
    icon: ShieldCheck,
    title: 'Review and approval',
    text: 'Keep consequential decisions with the assigned people and authorities.',
  },
  {
    icon: History,
    title: 'Versioned records',
    text: 'Preserve the relevant document and decision history.',
  },
  {
    icon: ListChecks,
    title: 'AI quality review',
    text: 'Capture accepted, corrected and rejected outputs through the product’s quality-measurement workflow.',
  },
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="home-heading">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-dot" />
              {messaging.descriptor}
            </p>
            <h1 id="home-heading">
              Move complex
              <br className="desktop-break" /> tenders <span>forward.</span>
            </h1>
            <p className="hero-description">{messaging.supportingLine}</p>
            <p className="hero-audience">{messaging.audience}</p>
            <div className="hero-actions">
              <PrimaryCTA />
              <Link className="text-link" to="/platform">
                Explore the Platform
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <p className="launch-note">
              <span />
              <span>{messaging.launchNote}</span>
            </p>
          </div>
          <div className="hero-visual">
            <div className="hero-orbit" aria-hidden="true" />
            <WorkspacePreview />
            <div className="visual-footnote">
              <span className="thin-line" />
              Connected work. Clear responsibility.
            </div>
          </div>
        </div>
      </section>

      <section className="outcomes-section section" aria-labelledby="outcome-heading">
        <div className="container">
          <div className="section-intro split-intro">
            <div>
              <p className="eyebrow">Procurement, with a clearer path</p>
              <h2 id="outcome-heading">
                Less manual effort.
                <br />
                More control over the work.
              </h2>
            </div>
            <div className="intro-body">
              <p>
                Prepare tenders faster. Evaluate bids with evidence. Keep decisions in your hands.
              </p>
              <p className="muted">
                Tenderabl connects requisitions, tender preparation, evaluation, award and
                post-award oversight through shared records and role-based workspaces, alongside
                your ERP and procurement portals.
              </p>
            </div>
          </div>
          <div className="outcomes-grid">
            {outcomes.map((item) => (
              <article className="outcome" key={item.title}>
                <span className="line-icon">
                  <item.icon size={25} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="platform"
        className="platform-section section"
        aria-labelledby="platform-heading"
      >
        <div className="container">
          <div className="section-intro">
            <p className="eyebrow">
              <span className="section-number">01</span>End-to-end workflow support
            </p>
            <h2 id="platform-heading">
              From preparation
              <br />
              through post-award.
            </h2>
            <p className="section-description">
              Keep the documents, decisions and responsibilities linked as work moves between teams.
              The system routes work through configured steps; teams monitor progress and act.
            </p>
          </div>
          <div className="workflow-summary">
            {workflowSummary.map((item, i) => {
              const Icon = summaryIcons[i];
              return (
                <div className="workflow-verb" key={item.verb}>
                  <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <strong>{item.verb}</strong>
                    <span>{item.caption}</span>
                  </div>
                  {i < 3 && <ArrowRight className="workflow-arrow" size={17} aria-hidden="true" />}
                </div>
              );
            })}
          </div>
          <ol className="lifecycle">
            {lifecycle.map((stage, i) => (
              <li key={stage.title}>
                <span className="stage-number">0{i + 1}</span>
                <h3>
                  <Link
                    className="block min-h-11 underline-offset-4 hover:underline"
                    to={`/platform#${lifecycleAnchors[i]}`}
                  >
                    {stage.title}
                  </Link>
                </h3>
                <p>{stage.text}</p>
              </li>
            ))}
          </ol>
          <Link
            className="disposal-row"
            to="/platform#disposal"
            aria-label="Explore disposal workflows"
          >
            <span className="disposal-icon">
              <Layers3 size={23} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <h3>Disposal workflows</h3>
              <p>
                A separate, controlled path for surplus, obsolete materials and assets, with linked
                auction or tender outcomes and closure records.
              </p>
            </div>
            <span className="small-label">Related workflow</span>
          </Link>
          <p className="scope-line">
            For goods, services, works, consultancy, annual maintenance and rate contracts.
          </p>
        </div>
      </section>

      <section
        id="workspaces"
        className="workspaces-section section"
        aria-labelledby="workspaces-heading"
      >
        <div className="container workspace-story">
          <div>
            <p className="eyebrow">
              <span className="section-number">02</span>Clear ownership and end-to-end visibility
            </p>
            <h2 id="workspaces-heading">
              See what is pending
              <br />
              and who needs to act.
            </h2>
            <p className="section-description">
              Role-based workspaces bring your tasks, tender progress, evidence and AI assistance
              together. See what you need to do and what you are waiting on, then open the relevant
              case to work with its records and next steps.
            </p>
            <Link className="text-link" to="/workspaces">
              Explore Workspaces & AI Companion
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="workspace-beats">
            {workspaceBeats.map((beat) => (
              <article key={beat.title}>
                <beat.icon size={22} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>{beat.title}</h3>
                  <p>{beat.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="workspace-map">
            <div className="map-node">
              <Users size={24} aria-hidden="true" />
              <strong>Your role workspace</strong>
              <span>Priorities across your responsibilities</span>
            </div>
            <ArrowRight className="map-arrow" size={23} aria-hidden="true" />
            <div className="map-node map-node-primary">
              <img src="/brand/tenderabl-symbol.svg" width="26" height="26" alt="" />
              <strong>The tender or contract</strong>
              <span>One connected case context</span>
            </div>
            <ArrowRight className="map-arrow" size={23} aria-hidden="true" />
            <div className="map-node">
              <Sparkles size={24} aria-hidden="true" />
              <strong>AI assistance, in context</strong>
              <span>Evidence, drafts and the next step</span>
            </div>
            <p>
              <LockKeyhole size={14} aria-hidden="true" />
              The same work and records, viewed through each person’s responsibilities and
              permissions.
            </p>
          </div>
        </div>
        <section id="evidence" className="evidence-section" aria-labelledby="evidence-heading">
          <div className="container">
            <div className="section-intro evidence-intro">
              <div>
                <p className="eyebrow">Workspaces in practice · Evidence-led evaluation</p>
                <h3 id="evidence-heading">
                  Open a finding. See the evidence. <br />
                  Record the decision.
                </h3>
              </div>
              <p>
                Review tender criteria, bidder evidence and AI-assisted findings together. Follow
                document references, record corrections and prepare clarification requests without
                losing the context of the evaluation.
              </p>
            </div>
            <EvidenceReview />
            <div className="evidence-bottom">
              <p>
                <ShieldCheck size={19} aria-hidden="true" />
                AI assists the review. The authorised evaluator records the conclusion.
              </p>
              <Link className="text-link" to="/ai-and-control">
                See AI & Human Control
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </section>

      <section
        id="ai-and-control"
        className="ai-control-section section"
        aria-labelledby="ai-heading"
      >
        <div className="container ai-control-grid">
          <div className="ai-column">
            <p className="eyebrow">
              <span className="section-number">03</span>AI assistance for tendering
            </p>
            <h2 id="ai-heading">
              Drafting, bid review
              <br />
              and source-backed answers.
            </h2>
            <div className="ai-task-list">
              {aiTasks.map((item) => (
                <article key={item.title}>
                  <item.icon size={23} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="control-column">
            <p className="eyebrow">
              <span className="section-number">04</span>Human control built in
            </p>
            <h2>
              Approvals, audit trails,
              <br />
              transparency.
            </h2>
            <p className="control-intro">
              Configure responsibilities and approval routes around your organisation. Keep
              documents, correspondence, reviewer inputs and approvals linked to the procurement
              record.
            </p>
            <div className="control-list">
              {controls.map((item) => (
                <article key={item.title}>
                  <item.icon size={23} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <Link
              className="text-link home-control-link"
              to="/ai-and-control#review-and-accountability"
            >
              Explore AI & Human Control
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="fit-section section" aria-label="Organisational and system fit">
        <div className="container fit-grid">
          <article id="public-sector" className="fit-panel public-sector-panel">
            <Building2 size={30} strokeWidth={1.4} aria-hidden="true" />
            <p className="eyebrow">For Indian PSUs & enterprises</p>
            <h2>Designed for policy-driven procurement.</h2>
            <p>
              Bring approval hierarchies, committee reviews, tender-specific criteria and audit
              requirements into a connected workflow.
            </p>
            <ul className="policy-list">
              <li>
                <Check size={16} aria-hidden="true" />
                Defined approval responsibilities
              </li>
              <li>
                <Check size={16} aria-hidden="true" />
                Connected committee reviews
              </li>
              <li>
                <Check size={16} aria-hidden="true" />
                Records ready for authorised review
              </li>
            </ul>
            <Link className="text-link" to="/public-sector">
              Tenderabl for Indian PSUs
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </article>
          <article id="integrations" className="fit-panel integrations-panel">
            <Network size={30} strokeWidth={1.4} aria-hidden="true" />
            <p className="eyebrow">Integrations & deployment</p>
            <h2>Work alongside the systems you already use.</h2>
            <p>
              Keep your ERP as the transaction system of record and your approved procurement portal
              as the supplier-facing channel. Define the exchanges that connect them to Tenderabl.
            </p>
            <div className="system-boundary">
              <div>
                <span>ERP</span>
                <small>Transactions</small>
              </div>
              <span className="boundary-connector" aria-hidden="true">
                ↔
              </span>
              <div className="boundary-tenderabl">
                <img src="/brand/tenderabl-symbol.svg" width="23" height="23" alt="" />
                <span>Tenderabl</span>
                <small>Internal workflow</small>
              </div>
              <span className="boundary-connector" aria-hidden="true">
                ↔
              </span>
              <div>
                <span>Portal</span>
                <small>Supplier channel</small>
              </div>
            </div>
            <p className="integration-note">
              Exchanges depend on available access and the agreed integration scope.
            </p>
            <Link className="text-link" to="/integrations">
              Review Integrations & Deployment
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      <section className="closing-section">
        <div className="container closing-inner">
          <div>
            <p className="eyebrow">Let’s move your procurement forward</p>
            <h2>
              See how Tenderabl
              <br />
              fits your organisation.
            </h2>
            <p>
              Explore Tenderabl, discuss your procurement workflows and identify the configuration,
              integrations and any additional enhancements your organisation needs.
            </p>
          </div>
          <div className="closing-action">
            <PrimaryCTA />
            <span>A product conversation, built around your process.</span>
          </div>
        </div>
      </section>
    </>
  );
}
