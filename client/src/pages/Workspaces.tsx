import {
  ArrowRight,
  Check,
  ClipboardList,
  FileText,
  FolderOpen,
  LockKeyhole,
  Sparkles,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CapabilityGrid,
  PageClosing,
  PageHero,
  PageMenu,
  SectionHeading,
} from '../components/PageSections';
import { WorkspaceJourney } from '../components/WorkspaceJourney';
import { workspaceRoles } from '../content/workspace-example';
import '../workspaces.css';

const attention = [
  { title: 'My actions', text: 'Reviews, approvals, returns and clarifications assigned to you.' },
  {
    title: 'Waiting on others',
    text: 'Contributions and decisions needed from the responsible people.',
  },
  {
    title: 'Issues and deadlines',
    text: 'Recorded shortfalls, overdue tasks and approaching dates, linked to the work they affect.',
  },
  {
    title: 'Ready for review',
    text: 'AI-prepared findings, drafts or summaries that need your attention before they move forward.',
  },
];
const companion = [
  {
    title: 'Understand the situation',
    text: 'Ask about status, recorded blockers, missing contributions and applicable policy references.',
  },
  {
    title: 'Inspect the basis',
    text: 'Follow the relevant task, document or response. See where information is incomplete or still needs review.',
  },
  {
    title: 'Prepare a next step',
    text: "Draft a follow-up, clarification or issue summary for the responsible person's review.",
  },
  {
    title: 'Use the authorised workflow',
    text: 'Take the supported next step through the existing task and approval process, then check its recorded outcome.',
  },
];

export function WorkspacesPage() {
  return (
    <>
      <PageHero
        eyebrow="Workspaces & AI Companion"
        title="Your work, priorities and AI assistance. In one workspace."
        description="See the progress, pending actions and issues relevant to your role. Open the tender or contract behind them, ask questions in context and prepare the next step with the right information and controls."
        link={{ href: '/workspaces#workspace-example', label: 'See the workspace example' }}
      />
      <PageMenu
        items={[
          { id: 'connected-views', label: 'Connected views' },
          { id: 'workspace-example', label: 'Workspace example' },
          { id: 'roles', label: 'Your role' },
          { id: 'companion', label: 'AI companion' },
          { id: 'ai-work', label: 'Reviewable AI work' },
        ]}
      />

      <section className="detail-section workspace-connected" id="connected-views">
        <div className="container">
          <SectionHeading
            eyebrow="Two connected views"
            title="Start with your responsibilities. Open the case behind them."
          />
          <div className="workspace-view-pair">
            <article>
              <Users size={28} aria-hidden="true" />
              <p className="eyebrow">Across your responsibilities</p>
              <h3>Your role workspace</h3>
              <p>
                See assignments, pending approvals, approaching deadlines and recorded blockers
                across the work you are responsible for. Separate what you must do from what you are
                waiting on.
              </p>
            </article>
            <div className="workspace-view-connector" aria-hidden="true">
              <ArrowRight size={23} />
            </div>
            <article>
              <FolderOpen size={28} aria-hidden="true" />
              <p className="eyebrow">Within the selected case</p>
              <h3>The tender or contract workspace</h3>
              <p>
                Open the selected case with its progress, participants, documents, evidence,
                correspondence, decisions and outstanding issues. Follow the links to the relevant
                task or review.
              </p>
            </article>
          </div>
          <p className="workspace-support">
            Both views work from connected procurement records. A task does not become a separate
            copy when another team or reviewer takes it forward.
          </p>
        </div>
      </section>

      <section className="detail-section workspace-illustration-section" id="workspace-example">
        <div className="container">
          <SectionHeading
            eyebrow="Explore the working experience"
            title="From a blocked tender to a reviewable next step."
          >
            <p>
              Start with the buyer's priorities, open the sample tender and follow the evidence
              behind a prepared next step.
            </p>
          </SectionHeading>
          <WorkspaceJourney />
        </div>
      </section>

      <section className="detail-section" id="attention">
        <div className="container">
          <SectionHeading
            eyebrow="What needs attention"
            title="More than status. A clear next step."
          >
            <p>
              Open an item to see why it needs attention, what has already happened and which
              actions your role can take.
            </p>
          </SectionHeading>
          <CapabilityGrid items={attention} />
        </div>
      </section>

      <section className="detail-section workspace-roles-section" id="roles">
        <div className="container">
          <SectionHeading
            eyebrow="Different responsibilities, connected context"
            title="A workspace shaped around your role."
          >
            <p>
              Role names, responsibilities and access are configured for your organisation. Shared
              context does not mean everyone sees the same information or can take the same actions.
            </p>
          </SectionHeading>
          <div className="workspace-role-list">
            <div className="workspace-role-labels" aria-hidden="true">
              <span>Example role</span>
              <span>What needs your attention</span>
              <span>An inquiry in context</span>
            </div>
            {workspaceRoles.map((role) => (
              <article key={role.name}>
                <h3>{role.name}</h3>
                <p>{role.text}</p>
                <blockquote>“{role.inquiry}”</blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="detail-section workspace-companion-section" id="companion">
        <div className="container">
          <SectionHeading
            eyebrow="Work with the companion in context"
            title="Ask. Understand. Prepare the next step."
          >
            <p>
              The AI companion works with the authorised records in your selected workspace. Ask
              about a task, review the supporting information and discuss a possible next step
              without rebuilding the case context.
            </p>
          </SectionHeading>
          <div className="workspace-companion-steps">
            {companion.map((step, index) => (
              <article key={step.title}>
                <span className="workspace-step-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <p className="workspace-dark-note">
            <LockKeyhole size={17} aria-hidden="true" />
            <span>
              Help with an issue should lead back to the work: its owner, evidence, next action and
              resolution record. AI assistance does not itself approve a decision or close a task.
            </span>
          </p>
        </div>
      </section>

      <section className="detail-section" id="ai-work">
        <div className="container">
          <SectionHeading
            eyebrow="Make AI work visible"
            title="See what AI has prepared—and what still needs you."
          >
            <p>
              Follow AI-assisted work from processing to a reviewable output. Open the supporting
              evidence, correct or return the result and keep the review connected to the original
              task.
            </p>
          </SectionHeading>
          <div className="workspace-ai-visibility">
            <div className="workspace-ai-state-area">
              <p className="workspace-example-label">
                Illustrative workflow states · Not live processing
              </p>
              <ol
                className="workspace-ai-states"
                aria-label="Example progression of AI-assisted work"
              >
                <li>
                  <Sparkles size={19} aria-hidden="true" />
                  <strong>In progress</strong>
                  <span>Work is being prepared.</span>
                </li>
                <li>
                  <ClipboardList size={19} aria-hidden="true" />
                  <strong>Ready for review</strong>
                  <span>A person checks the output.</span>
                </li>
                <li>
                  <Check size={19} aria-hidden="true" />
                  <strong>Reviewed</strong>
                  <span>The review is recorded.</span>
                </li>
              </ol>
              <div className="workspace-ai-exceptions">
                <div>
                  <strong>Needs input</strong>
                  <span>Required information is missing.</span>
                </div>
                <div>
                  <strong>Processing failed</strong>
                  <span>The work needs attention.</span>
                </div>
              </div>
              <p className="workspace-small-copy">
                An example progression, not a single state model for every task.
              </p>
            </div>
            <aside className="workspace-ai-output">
              <FileText size={25} aria-hidden="true" />
              <p className="eyebrow">Sample work product</p>
              <h3>A follow-up draft, ready for a person.</h3>
              <p>
                A draft can be ready while the approval is still pending. A message can be recorded
                while the underlying issue remains open.
              </p>
              <Link to="/workspaces#workspace-example" className="text-link">
                Explore the draft example
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="detail-section workspace-boundary" id="permissions">
        <div className="container">
          <LockKeyhole size={31} aria-hidden="true" />
          <div>
            <SectionHeading
              eyebrow="Your responsibilities define the boundary"
              title="A connected view, within your authority."
            >
              <p>
                Workspace visibility and AI assistance follow the same access, confidentiality and
                approval controls as the rest of Tenderabl. Viewing a record does not grant
                permission to change it, and preparing an action does not authorise its execution.
              </p>
            </SectionHeading>
            <Link to="/ai-and-control#review-and-accountability" className="text-link">
              Explore AI & Human Control
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <PageClosing title="Walk through the work your team does every day.">
        <p>
          Discuss your roles, recurring bottlenecks and review steps. Explore the available
          workspace and AI capabilities, and identify the configuration or enhancements your
          organisation needs.
        </p>
      </PageClosing>
    </>
  );
}
