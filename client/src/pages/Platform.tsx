import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ClipboardList,
  FileCheck2,
  FileSearch,
  FileText,
  FolderOpen,
  History,
  ListChecks,
  MessageSquareText,
  Network,
  Recycle,
  ShieldCheck,
} from 'lucide-react';
import {
  CapabilityGrid,
  PageClosing,
  PageHero,
  PageMenu,
  SectionHeading,
} from '../components/PageSections';
import { workflowSummary } from '../content/site';
import '../platform-ai.css';

const summaryIcons = [FileText, FileSearch, ShieldCheck, ListChecks];
const stages = [
  {
    id: 'requisition-estimation',
    name: 'Requisition & Estimation',
    icon: ClipboardList,
    title: 'Start with a complete requirement and a clear estimate basis.',
    description:
      'Bring approved requisitions into the procurement workflow, identify missing information and prepare estimates using relevant historical, inventory and quotation references.',
    capabilities: [
      {
        title: 'Requisition intake and checks',
        text: 'Review completeness, supporting documents, duplicates and budget references.',
      },
      {
        title: 'Planning and reference data',
        text: 'Review purchase history, available stock and opportunities to group related requirements.',
      },
      {
        title: 'Budgetary enquiries',
        text: 'Prepare and track enquiries, quotations and supporting correspondence.',
      },
      {
        title: 'Controlled estimates',
        text: 'Assemble the estimate basis, route approval and protect confidential estimate information.',
      },
    ],
    outcome: 'A reviewed requirement and approved estimate ready for tender preparation.',
    boundary:
      'Historical comparisons and source-system data depend on available records and the agreed integration. Budget and inventory ledgers remain in your ERP.',
  },
  {
    id: 'tender-preparation',
    name: 'Tender Preparation',
    icon: FileText,
    title: 'Build the tender pack from approved inputs.',
    description:
      'Prepare tender documents from approved requirements, qualification criteria, clauses and templates. Keep reviews, changes and publication references connected to the tender file.',
    capabilities: [
      {
        title: 'Strategy and qualification notes',
        text: 'Draft and review the tender approach, qualification criteria and evaluation method.',
      },
      {
        title: 'Document assembly',
        text: 'Bring scope, specifications, price schedules, terms and annexures into a controlled pack.',
      },
      {
        title: 'Readiness and approval',
        text: 'Check required inputs, review inconsistencies and approve the version for release.',
      },
      {
        title: 'Queries and changes',
        text: 'Record pre-bid replies, corrigenda, due-date changes and linked publication history.',
      },
    ],
    outcome: 'An approved tender pack with its preparation and release history intact.',
    boundary:
      'Publication and bidder participation continue through your approved procurement portal, using the authorised exchange method.',
  },
  {
    id: 'evaluation-negotiation',
    name: 'Evaluation & Negotiation',
    icon: FileSearch,
    title: 'Evaluate bids with evidence and a shared review process.',
    description:
      'Organise opened bids, connect evidence to tender criteria and coordinate technical, commercial and committee reviews. Keep clarifications and revised offers linked to the findings they address.',
    capabilities: [
      {
        title: 'Document intake and extraction',
        text: 'Organise authorised bid documents and review extracted information with source references.',
      },
      {
        title: 'Criterion-level evaluation',
        text: 'Review qualification and compliance findings, deviations and clarification requirements.',
      },
      {
        title: 'Scoring and comparison',
        text: 'Apply approved scoring and commercial rules to reviewed inputs, with visible comparison results.',
      },
      {
        title: 'Committee and negotiation work',
        text: 'Record member reviews, sign-offs and dissent, and manage approved clarification or negotiation rounds.',
      },
    ],
    outcome: 'A reviewed evaluation record that supports an authorised award recommendation.',
    boundary:
      'Bid intake follows authorised opening. Price information follows the applicable price-opening and technical-qualification gates. Negotiation takes place only where your approved process allows it. AI findings and calculated rankings support the authorised award decision.',
  },
  {
    id: 'award-contracting',
    name: 'Award & Contracting',
    icon: FileCheck2,
    title: 'Carry approved decisions into award and contract setup.',
    description:
      'Prepare award notes and acceptance documents from approved evaluation results. Coordinate conditions, contract records and ERP handoffs without losing the link to the tender decision.',
    capabilities: [
      {
        title: 'Award recommendation',
        text: 'Prepare reviewable notes linked to evaluation findings, comparisons and agreed terms.',
      },
      {
        title: 'Approval and acceptance',
        text: 'Route approvals, issue the Letter of Acceptance and track acknowledgement and acceptance.',
      },
      {
        title: 'Contract assembly',
        text: 'Bring approved tender documents, changes, accepted offers and final terms together.',
      },
      {
        title: 'Handover and ERP references',
        text: 'Link contract ownership, conditions and the agreed ERP procurement-document exchange.',
      },
    ],
    outcome: 'A linked award and contract record ready for the agreed execution process.',
    boundary:
      'Contract execution and ERP document creation follow the sequence and prerequisites in your approved process.',
  },
  {
    id: 'post-award',
    name: 'Monitor through completion',
    kicker: 'Post-award oversight',
    icon: ListChecks,
    title: 'Monitor through completion.',
    description:
      'Keep obligations visible after award. Monitor contract execution, commercial changes and outstanding obligations through closure, with transaction visibility from the connected ERP.',
    capabilities: [
      {
        title: 'Milestones and obligations',
        text: 'Track delivery, inspections, conditions, guarantees, insurance and warranty periods.',
      },
      {
        title: 'Commercial changes',
        text: 'Manage authorised amendments, contractual escalation, delay-related calculations and associated records.',
      },
      {
        title: 'Performance and exceptions',
        text: 'Review supplier performance and track defaults, claims or disputes with appropriate access controls.',
      },
      {
        title: 'Execution and closure visibility',
        text: 'Follow receipts, invoice and payment status, inventory references and remaining closure actions.',
      },
    ],
    outcome: 'A clear view of obligations, exceptions and the records needed for closure.',
    boundary:
      'Post-award oversight and workflow coordination sit alongside ERP accounting, payment execution and stock ledgers. These transaction responsibilities remain with your ERP.',
  },
];

const sharedCapabilities = [
  {
    icon: ClipboardList,
    title: 'Work-Inbox and assignments',
    text: 'Keep ownership, pending actions and assigned reviews visible across your responsibilities.',
  },
  {
    icon: FolderOpen,
    title: 'Document library and versions',
    text: 'Connect the relevant documents and their versions to the procurement record.',
  },
  {
    icon: MessageSquareText,
    title: 'Correspondence and notifications',
    text: 'Keep enquiries, replies and follow-up communication with the work they concern.',
  },
  {
    icon: ShieldCheck,
    title: 'Roles and approvals',
    text: 'Route work through the people and authorities required by your process.',
  },
  {
    icon: History,
    title: 'Reporting and audit history',
    text: 'Review progress and the recorded history within your authorised access.',
  },
  {
    icon: Network,
    title: 'Integration monitoring and exceptions',
    text: 'Follow agreed exchanges and identify the exceptions that need attention.',
  },
];

export default function Platform() {
  return (
    <>
      <PageHero
        eyebrow="The Tenderabl platform"
        title="Connect the work behind every tender."
        description="Bring procurement preparation, evaluation, approvals and post-award oversight into connected workspaces and records. Tenderabl combines practical AI assistance with workflow controls and integration with existing systems."
        link={{ href: '/workspaces', label: 'Explore the working experience' }}
      >
        <figure
          className="platform-overview"
          aria-label="Five connected procurement stages with shared records"
        >
          <div className="platform-overview-brand">
            <img src="/brand/tenderabl-symbol-light.svg" width="27" height="29" alt="" />
            <span>One connected procurement record</span>
          </div>
          <ol className="platform-overview-stages">
            {stages.map(({ id, name, icon: Icon }, index) => (
              <li key={id}>
                <span className="platform-overview-number">0{index + 1}</span>
                <Icon size={18} aria-hidden="true" />
                <span>{name}</span>
                {index < stages.length - 1 && (
                  <ArrowDown size={14} className="platform-overview-connector" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
          <figcaption>
            <ShieldCheck size={16} aria-hidden="true" />
            People, evidence and approvals stay connected.
          </figcaption>
        </figure>
      </PageHero>

      <div className="platform-summary-band">
        <div className="container">
          <div className="platform-summary" role="group" aria-label="Procurement workflow summary">
            {workflowSummary.map(({ verb, caption }, index) => {
              const Icon = summaryIcons[index];
              return (
                <div key={verb}>
                  <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
                  <p>
                    <strong>{verb}</strong>
                    <span>{caption}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <PageMenu
        items={[
          ...stages.map(({ id, name }) => ({ id, label: name })),
          { id: 'disposal', label: 'Disposal' },
          { id: 'shared-capabilities', label: 'Shared capabilities' },
        ]}
      />

      <div className="platform-stage-collection">
        {stages.map((stage, index) => (
          <section
            key={stage.id}
            id={stage.id}
            className="detail-section platform-stage"
            aria-labelledby={`${stage.id}-heading`}
          >
            <div className="container">
              <div className="platform-stage-intro">
                <div className="platform-stage-index" aria-hidden="true">
                  <span>0{index + 1}</span>
                  <stage.icon size={26} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="eyebrow">{stage.kicker ?? stage.name}</p>
                  <h2 id={`${stage.id}-heading`}>{stage.title}</h2>
                  <p className="platform-stage-description">{stage.description}</p>
                </div>
              </div>
              <div className="platform-stage-body">
                <CapabilityGrid items={stage.capabilities} />
                <div className="platform-stage-outcome">
                  <Check size={21} aria-hidden="true" />
                  <p>
                    <span>Ready for the next step</span>
                    <strong>{stage.outcome}</strong>
                  </p>
                </div>
                <p className="platform-stage-boundary">{stage.boundary}</p>
                {stage.id === 'evaluation-negotiation' && (
                  <Link className="text-link" to="/ai-and-control#evidence-to-decision">
                    Explore evidence and human review
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section id="disposal" className="detail-section platform-disposal">
        <div className="container">
          <div className="platform-disposal-heading">
            <Recycle size={33} strokeWidth={1.5} aria-hidden="true" />
            <SectionHeading
              eyebrow="A related workflow"
              title="A separate, controlled workflow for disposal."
            >
              <p>
                Manage disposal cases for surplus, obsolete materials and assets, from initiation
                and valuation through approval, the designated tender or auction route, handover and
                closure.
              </p>
            </SectionHeading>
          </div>
          <ol className="disposal-sequence" aria-label="Disposal workflow">
            {[
              'Initiate',
              'Value and approve',
              'Tender or auction',
              'Record outcome',
              'Handover and close',
            ].map((step, index) => (
              <li key={step}>
                <span>0{index + 1}</span>
                <strong>{step}</strong>
                {index < 4 && <ArrowRight size={18} aria-hidden="true" />}
              </li>
            ))}
          </ol>
          <p className="platform-disposal-note">
            Disposal runs independently of the purchase journey. Tender or auction activity follows
            the designated external route; Tenderabl coordinates the case, approvals and records.
          </p>
        </div>
      </section>

      <section id="shared-capabilities" className="detail-section platform-shared">
        <div className="container">
          <SectionHeading eyebrow="Across the lifecycle" title="Shared workspaces and controls.">
            <p>
              Start with the work relevant to your role, then open the tender or contract behind it.
              Keep tasks, documents, evidence and correspondence connected as responsibilities pass
              between teams.
            </p>
          </SectionHeading>
          <div className="platform-shared-grid">
            {sharedCapabilities.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <Link className="text-link" to="/workspaces">
            Explore Workspaces & AI Companion
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <PageClosing title="Connect the workflow around your organisation.">
        <p>
          Configure the relevant workflows, responsibilities and integrations around your
          organisation’s procurement process.
        </p>
      </PageClosing>
    </>
  );
}
