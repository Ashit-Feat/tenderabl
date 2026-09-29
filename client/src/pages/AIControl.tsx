import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CircleX,
  FileSearch,
  FileText,
  GitCompareArrows,
  MessageSquareText,
  PencilLine,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { EvidenceReview } from '../components/ProductExamples';
import { PageClosing, PageHero, PageMenu, SectionHeading } from '../components/PageSections';
import '../platform-ai.css';

const aiTasks = [
  {
    icon: ScanLine,
    title: 'Read and organise documents',
    text: 'Extract information from supported bid documents and link values to their source document and page.',
    boundary: 'Extracted values remain reviewable and correctable.',
  },
  {
    icon: FileText,
    title: 'Draft procurement content',
    text: 'Prepare working drafts of tender sections, notes, clarifications and summaries from relevant inputs.',
    boundary: 'AI text needs review before it becomes approved content.',
  },
  {
    icon: FileSearch,
    title: 'Support evaluation',
    text: 'Map evidence to criteria and identify potential gaps or deviations for review.',
    boundary: 'Authorised evaluators decide qualification and compliance conclusions.',
  },
  {
    icon: GitCompareArrows,
    title: 'Assist comparison and negotiation',
    text: 'Summarise commercial differences and prepare supporting notes from approved data.',
    boundary:
      'Calculations follow approved rules; negotiation and award follow the authorised process.',
  },
  {
    icon: MessageSquareText,
    title: 'Answer procurement questions',
    text: 'Retrieve authorised status, policy and record references in the selected role or case context.',
    boundary: 'Your existing access and action permissions apply to the assistant too.',
  },
];

const decisionSteps = [
  { icon: FileText, title: 'Source', text: 'Open the submitted document and relevant reference.' },
  {
    icon: Sparkles,
    title: 'AI assistance',
    text: 'Review the extracted fact, draft or criterion finding.',
  },
  {
    icon: Users,
    title: 'Human review',
    text: 'Accept, correct or return the output, recording the required reason.',
  },
  {
    icon: ShieldCheck,
    title: 'Authorised action',
    text: 'Follow the applicable review and approval route.',
  },
];

const accountabilityControls = [
  {
    title: 'Evidence references',
    text: 'Follow an extracted value or evaluation finding back to its supporting document.',
  },
  {
    title: 'Clarification and correction',
    text: 'Keep shortfalls and reviewer corrections visible instead of treating an unsupported answer as settled.',
  },
  {
    title: 'Commercial calculation rules',
    text: 'Defined rules govern commercial calculations, using reviewed inputs and approved calculation methods.',
  },
  {
    title: 'Authorised decisions',
    text: 'Preserve the required reviewer, committee and approval responsibilities.',
  },
  {
    title: 'Access boundaries',
    text: 'Apply record permissions and confidentiality controls to workspaces, search and AI-assisted work as well as ordinary screens.',
  },
  {
    title: 'Action boundaries',
    text: 'Use supported actions through the authorised process. Keep preparation, review, execution and confirmation distinguishable.',
  },
];

export default function AIControl() {
  return (
    <>
      <PageHero
        eyebrow="AI assistance, with accountability"
        title="Let AI do more of the preparation. Keep people in charge of decisions."
        description="Tenderabl brings AI assistance for drafting, bid review and source-backed answers into procurement workflows. Review the evidence, correct the output and apply the approvals your process requires."
        link={{ href: '/workspaces', label: 'See the workspace experience' }}
      >
        <figure
          className="ai-authority-visual"
          aria-label="AI prepares work for human review and authorised action"
        >
          <div className="ai-authority-top">
            <Sparkles size={23} strokeWidth={1.5} aria-hidden="true" />
            <span className="eyebrow">AI prepares</span>
            <strong>Evidence. Drafts. Findings.</strong>
            <p>Grounded in the permitted procurement records.</p>
          </div>
          <div className="ai-authority-handoff">
            <span />
            <ArrowDown size={20} aria-hidden="true" />
            <span />
          </div>
          <div className="ai-authority-bottom">
            <Users size={24} strokeWidth={1.5} aria-hidden="true" />
            <span className="eyebrow">People decide</span>
            <strong>Review. Correct. Authorise.</strong>
            <p>The required people and approval route stay in control.</p>
          </div>
          <figcaption>Illustrative decision flow</figcaption>
        </figure>
      </PageHero>

      <PageMenu
        items={[
          { id: 'where-ai-helps', label: 'Where AI helps' },
          { id: 'evidence-to-decision', label: 'Evidence to decision' },
          { id: 'review-and-accountability', label: 'Review & accountability' },
          { id: 'ai-quality', label: 'AI quality' },
          { id: 'ai-data-handling', label: 'Data handling' },
        ]}
      />

      <section id="where-ai-helps" className="detail-section ai-task-section">
        <div className="container">
          <SectionHeading
            eyebrow="AI assistance for tendering"
            title="Drafting, bid review and source-backed answers."
          >
            <p>
              Practical assistance within the workflow, with a clear review responsibility for every
              kind of output.
            </p>
          </SectionHeading>
          <div className="ai-task-table">
            <div className="ai-task-table-labels" aria-hidden="true">
              <span>Work inside Tenderabl</span>
              <span>Where people retain control</span>
            </div>
            {aiTasks.map(({ icon: Icon, title, text, boundary }) => (
              <article className="ai-task-row" key={title}>
                <div className="ai-task-work">
                  <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
                <p className="ai-task-boundary">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <span>{boundary}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="evidence-to-decision" className="detail-section ai-evidence-section">
        <div className="container">
          <SectionHeading
            eyebrow="Evidence, assistance and judgement"
            title="From source document to accountable decision."
          >
            <p>
              Keep the original evidence, AI assistance and reviewer conclusion distinguishable. A
              generated answer is an input to the process, not an approval to proceed.
            </p>
          </SectionHeading>
          <ol className="ai-decision-steps">
            {decisionSteps.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <div>
                  <span>0{index + 1}</span>
                  <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                {index < 3 && (
                  <ArrowRight className="ai-step-connector" size={20} aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
          <div className="ai-evidence-example-heading">
            <h3>Try a criterion-level review.</h3>
            <p>
              Open the same illustrative tender used across the site. Choose a bidder, inspect the
              sample source and read an example reviewer note.
            </p>
          </div>
          <EvidenceReview />
          <div className="ai-outcome-boundary">
            <ShieldCheck size={21} aria-hidden="true" />
            <p>
              Where an action follows, its recorded outcome matters too.{' '}
              <strong>
                Preparing a clarification does not issue it; issuing it does not resolve the
                evidence query.
              </strong>
            </p>
          </div>
        </div>
      </section>

      <section id="review-and-accountability" className="detail-section ai-accountability">
        <div className="container">
          <SectionHeading
            eyebrow="Human control built in"
            title="Approvals, audit trails, transparency."
          >
            <p>
              Keep evidence, calculation rules and decision authority visible throughout the work.
            </p>
          </SectionHeading>
          <div className="ai-accountability-grid">
            {accountabilityControls.map(({ title, text }, index) => (
              <article key={title}>
                <span className="ai-control-index" aria-hidden="true">
                  0{index + 1}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ai-quality" className="detail-section ai-quality-section">
        <div className="container ai-quality-layout">
          <SectionHeading
            eyebrow="Review, measure, improve"
            title="Measure AI output quality, not just activity."
          >
            <p>
              Tenderabl’s AI Accuracy Measurement Tool links assessed outputs to their source
              references and reviewer feedback. Review accepted, corrected and rejected outputs,
              examine errors by task category and keep the measurement record available for
              authorised review.
            </p>
            <p>
              Critical errors need attention even when an overall score looks acceptable. Quality
              measurement supports review and improvement; it does not remove the need for human
              judgement.
            </p>
          </SectionHeading>
          <figure className="ai-quality-flow" aria-label="Qualitative AI output review workflow">
            <div className="ai-quality-flow-heading">
              <span className="eyebrow">Every assessed output</span>
              <strong>Source reference + reviewer feedback</strong>
            </div>
            <div className="ai-quality-outcomes">
              <div>
                <span className="ai-quality-icon quality-accepted">
                  <Check size={18} aria-hidden="true" />
                </span>
                <strong>Accepted</strong>
                <p>Retain the reviewed output and its evidence.</p>
              </div>
              <div>
                <span className="ai-quality-icon quality-corrected">
                  <PencilLine size={18} aria-hidden="true" />
                </span>
                <strong>Corrected</strong>
                <p>Record the change and reviewer feedback.</p>
              </div>
              <div>
                <span className="ai-quality-icon quality-rejected">
                  <CircleX size={18} aria-hidden="true" />
                </span>
                <strong>Rejected</strong>
                <p>Keep the issue visible for quality review.</p>
              </div>
            </div>
            <figcaption>
              <FileSearch size={18} aria-hidden="true" />
              <span>
                Review task categories, errors and critical findings.
                <small>Illustrative review flow</small>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="ai-data-handling" className="detail-section ai-data-section">
        <div className="container ai-data-layout">
          <ShieldCheck size={38} strokeWidth={1.4} aria-hidden="true" />
          <div>
            <SectionHeading
              eyebrow="AI and data handling"
              title="Agree the boundaries before processing procurement data."
            >
              <p>
                Review the AI-processing design with your IT and security teams, including the
                information permitted for each task, access controls, model-provider arrangements,
                retention and the records available for review.
              </p>
            </SectionHeading>
            <Link className="text-link" to="/integrations#deployment-security">
              Review Integrations & Deployment
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <PageClosing title="See AI assistance in a procurement workflow.">
        <p>
          Discuss the document types, review steps and approval boundaries that matter to your
          organisation.
        </p>
      </PageClosing>
    </>
  );
}
