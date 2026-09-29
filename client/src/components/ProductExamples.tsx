import { useId, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardList,
  FileSearch,
  FileText,
  FolderOpen,
  LayoutDashboard,
  MessageSquareText,
  PanelLeft,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { evidenceBidders, tenderFixture, type BidderId } from '../content/fixtures';

export function WorkspacePreview() {
  return (
    <figure
      className="workspace-preview"
      aria-label="Illustrative buyer workspace using synthetic data"
    >
      <div className="workspace-shell">
        <aside className="workspace-rail" aria-hidden="true">
          <span className="workspace-rail-brand">
            <img src="/brand/tenderabl-symbol-light.svg" alt="" width="23" height="24" />
          </span>
          <span className="workspace-rail-item is-active">
            <LayoutDashboard size={18} />
          </span>
          <span className="workspace-rail-item">
            <FolderOpen size={18} />
          </span>
          <span className="workspace-rail-item">
            <ClipboardList size={18} />
          </span>
          <span className="workspace-rail-item">
            <MessageSquareText size={18} />
          </span>
          <span className="workspace-rail-bottom">
            <ShieldCheck size={18} />
          </span>
        </aside>

        <div className="workspace-main">
          <div className="workspace-topbar">
            <span>
              <PanelLeft size={15} aria-hidden="true" /> Buyer workspace
            </span>
            <span className="workspace-authorised">
              <ShieldCheck size={13} aria-hidden="true" /> Authorised view
            </span>
          </div>

          <div className="workspace-content">
            <div className="workspace-heading">
              <div>
                <p className="example-eyebrow">Your work, in focus</p>
                <h2>My priorities</h2>
              </div>
              <span className="workspace-snapshot">1 tender needs attention</span>
            </div>

            <div
              className="workspace-tabs"
              role="group"
              aria-label="Illustrated workspace categories"
            >
              <span className="is-active">
                My actions <span>1</span>
              </span>
              <span>Waiting on others</span>
              <span>Ready for review</span>
            </div>

            <div className="workspace-tender">
              <div className="workspace-tender-top">
                <span className="workspace-reference">
                  <FolderOpen size={14} aria-hidden="true" /> {tenderFixture.reference}
                </span>
                <span className="workspace-stage">{tenderFixture.stage}</span>
              </div>
              <h3>{tenderFixture.title}</h3>
              <div className="workspace-task-grid">
                <div className="workspace-task">
                  <FileSearch size={17} aria-hidden="true" />
                  <div>
                    <strong>{tenderFixture.evidenceQueries.length} evidence queries</strong>
                    <span>Scope unclear · certificate absent</span>
                  </div>
                  <span className="workspace-task-state">Open</span>
                </div>
                <div className="workspace-task">
                  <Users size={17} aria-hidden="true" />
                  <div>
                    <strong>Committee review</strong>
                    <span>Assigned technical reviewer</span>
                  </div>
                  <span className="workspace-task-state">Pending</span>
                </div>
              </div>
            </div>

            <div className="workspace-draft">
              <div className="workspace-draft-icon">
                <Sparkles size={19} aria-hidden="true" />
              </div>
              <div className="workspace-draft-copy">
                <span className="example-eyebrow">AI-prepared follow-up</span>
                <strong>Ready for your review</strong>
                <span>
                  Draft linked to {tenderFixture.reviewTask.reference} ·{' '}
                  {tenderFixture.aiDraft.reviewState}
                </span>
              </div>
              <span className="workspace-draft-state">{tenderFixture.aiDraft.dispatchState}</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="example-caption">
        Illustrative workflow · Synthetic data · No live actions
      </figcaption>
    </figure>
  );
}

export function EvidenceReview() {
  const [selectedId, setSelectedId] = useState<BidderId>('B');
  const [sourceOpen, setSourceOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const instanceId = useId();
  const selectedBidder = evidenceBidders.find((bidder) => bidder.id === selectedId)!;
  const sourceId = `${instanceId}-source`;
  const reviewId = `${instanceId}-review`;

  function selectBidder(id: BidderId) {
    setSelectedId(id);
    setSourceOpen(false);
    setReviewOpen(false);
  }

  return (
    <div className="evidence-example">
      <div className="evidence-toolbar">
        <div>
          <span className="example-eyebrow">
            {tenderFixture.reference} · {tenderFixture.stage}
          </span>
          <h4>One criterion. Every finding in context.</h4>
        </div>
        <span className="evidence-sample-label">
          <FileSearch size={15} aria-hidden="true" /> Interactive example
        </span>
      </div>

      <p className="evidence-criterion">
        <strong>Sample criterion</strong> {tenderFixture.criterion}
      </p>

      <div className="evidence-grid">
        <div className="bidder-list" role="group" aria-label="Choose a sample bidder">
          <p className="example-instruction">
            Choose a bidder to explore the finding and evidence.
          </p>
          <div className="bidder-list-heading">
            <span>Bidder</span>
            <span>AI-assisted finding</span>
          </div>
          {evidenceBidders.map((bidder) => (
            <button
              type="button"
              key={bidder.id}
              className={`bidder-card${selectedId === bidder.id ? ' is-selected' : ''}`}
              aria-pressed={selectedId === bidder.id}
              aria-controls={`${instanceId}-detail`}
              onClick={() => selectBidder(bidder.id)}
            >
              <span className="bidder-name">
                <span className="bidder-initial">{bidder.id}</span>
                {bidder.name}
              </span>
              <span className="bidder-finding">
                <span
                  className={`status-pill ${bidder.finding === 'Met' ? 'status-clear' : 'status-pending'}`}
                >
                  {bidder.finding === 'Met' && <Check size={12} aria-hidden="true" />}
                  {bidder.finding}
                </span>
                <span className="bidder-review">{bidder.reviewState}</span>
              </span>
              <ArrowRight size={16} className="bidder-arrow" aria-hidden="true" />
            </button>
          ))}
          <p className="bidder-list-note">
            <ShieldCheck size={16} aria-hidden="true" /> AI assists. The authorised evaluator
            decides.
          </p>
        </div>

        <section
          className="evidence-detail"
          id={`${instanceId}-detail`}
          aria-labelledby={`${instanceId}-title`}
        >
          <div className="evidence-detail-top">
            <div>
              <span className="example-eyebrow">Evidence & review</span>
              <h5 id={`${instanceId}-title`}>{selectedBidder.name}</h5>
            </div>
            <span className="evidence-review-state">Awaiting reviewer decision</span>
          </div>
          <div className="evidence-finding">
            <span className="example-eyebrow">
              <Sparkles size={13} aria-hidden="true" /> AI-assisted finding
            </span>
            <strong>{selectedBidder.finding}</strong>
            <p>{selectedBidder.explanation}</p>
          </div>
          <div className="evidence-source">
            <FileText size={17} aria-hidden="true" />
            <div>
              <span className="example-eyebrow">Sample source</span>
              <p>{selectedBidder.source}</p>
            </div>
          </div>

          {selectedBidder.excerpt && (
            <>
              <button
                className="example-control"
                type="button"
                aria-expanded={sourceOpen}
                aria-controls={sourceId}
                onClick={() => setSourceOpen(!sourceOpen)}
              >
                {sourceOpen ? 'Hide sample evidence' : 'View sample evidence'}
                <ChevronDown
                  size={15}
                  className={sourceOpen ? 'is-open' : undefined}
                  aria-hidden="true"
                />
              </button>
              <div className="source-excerpt" id={sourceId} hidden={!sourceOpen}>
                <span className="example-eyebrow">Synthetic excerpt</span>
                <blockquote>“{selectedBidder.excerpt}”</blockquote>
                <p>This excerpt is invented for the illustration.</p>
              </div>
            </>
          )}

          {selectedBidder.reviewerNote && (
            <>
              <button
                className="example-control review-example-control"
                type="button"
                aria-expanded={reviewOpen}
                aria-controls={reviewId}
                onClick={() => setReviewOpen(!reviewOpen)}
              >
                {reviewOpen ? 'Hide review example' : 'Show review example'}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <div className="review-example" id={reviewId} hidden={!reviewOpen}>
                <span className="example-eyebrow">Illustrative reviewer note</span>
                <p>“{selectedBidder.reviewerNote}”</p>
                <span>Example only. No decision saved or clarification sent.</span>
              </div>
            </>
          )}
        </section>
      </div>
      <p className="example-caption">
        Illustrative workflow using synthetic data. No live tender records or actions.
      </p>
      <span className="sr-only" role="status">
        {selectedBidder.name} selected. {selectedBidder.finding}. Awaiting reviewer decision.
      </span>
    </div>
  );
}
