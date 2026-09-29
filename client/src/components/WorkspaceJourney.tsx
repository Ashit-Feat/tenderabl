import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  FolderOpen,
  LockKeyhole,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { evidenceBidders, tenderFixture } from '../content/fixtures';
import { workspaceExample } from '../content/workspace-example';

type Source = 'B' | 'C' | 'review';

export function WorkspaceJourney() {
  const [view, setView] = useState<'role' | 'case'>('role');
  const [inquiry, setInquiry] = useState(false);
  const [draft, setDraft] = useState(false);
  const [dispatch, setDispatch] = useState(false);
  const [source, setSource] = useState<Source | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const sourceHeading = useRef<HTMLHeadingElement>(null);
  const inquiryHeading = useRef<HTMLHeadingElement>(null);
  const draftHeading = useRef<HTMLHeadingElement>(null);
  const dispatchHeading = useRef<HTMLHeadingElement>(null);
  const bidder = evidenceBidders.find((item) => item.id === source);

  function changeView(next: 'role' | 'case') {
    setView(next);
    setAnnouncement(
      next === 'case'
        ? 'Sample tender opened. Two evidence queries and one committee review remain open.'
        : 'Buyer role workspace opened.',
    );
    requestAnimationFrame(() => heading.current?.focus());
  }

  function showSource(next: Source) {
    setSource(next);
    setAnnouncement(
      next === 'review' ? 'Outstanding committee review shown.' : `Evidence query ${next} shown.`,
    );
    requestAnimationFrame(() => sourceHeading.current?.focus());
  }

  function reset() {
    setView('role');
    setInquiry(false);
    setDraft(false);
    setDispatch(false);
    setSource(null);
    setAnnouncement('Example reset to the initial buyer workspace. No real records have changed.');
    requestAnimationFrame(() => heading.current?.focus());
  }

  return (
    <div className="workspace-journey">
      <div className="journey-label">
        <span>
          <Sparkles size={15} aria-hidden="true" />
          {workspaceExample.label}
        </span>
        <button type="button" onClick={reset}>
          <RotateCcw size={14} aria-hidden="true" />
          Reset example
        </button>
      </div>
      <div className="sr-only" role="status" aria-live="polite">
        {announcement}
      </div>
      <div className="journey-header">
        <div>
          <p className="journey-kicker">
            {view === 'role'
              ? 'Role workspace · Buyer'
              : `${tenderFixture.reference} · Tender workspace`}
          </p>
          <h3 ref={heading} tabIndex={-1}>
            {view === 'role' ? 'My priorities' : tenderFixture.title}
          </h3>
        </div>
        {view === 'case' ? (
          <button className="journey-back" type="button" onClick={() => changeView('role')}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to role workspace
          </button>
        ) : (
          <span className="journey-snapshot">Fixed illustrative snapshot</span>
        )}
      </div>

      {view === 'role' ? (
        <div className="journey-role-view">
          <div className="journey-role-main">
            <p className="journey-kicker">1 tender needs attention</p>
            <div className="journey-tender-card">
              <div className="journey-tender-mark">
                <FolderOpen size={23} aria-hidden="true" />
              </div>
              <div>
                <p className="journey-reference">{tenderFixture.reference}</p>
                <h4>{tenderFixture.title}</h4>
                <p>{tenderFixture.stage} · Clearance not approved</p>
              </div>
            </div>
            <div className="journey-counts">
              <div>
                <strong>2</strong>
                <span>Open evidence queries</span>
              </div>
              <div>
                <strong>1</strong>
                <span>Pending committee review</span>
              </div>
            </div>
            <p className="journey-small-note">These are linked records within the same tender.</p>
            <button className="journey-primary" type="button" onClick={() => changeView('case')}>
              Open sample tender
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
          <aside
            className="journey-role-aside"
            aria-label="Work waiting on others and ready for review"
          >
            <div>
              <p className="journey-kicker">Waiting on others</p>
              <h4>Technical committee review</h4>
              <p>
                {tenderFixture.reviewTask.reference} · {tenderFixture.reviewTask.state}
              </p>
              <span className="journey-small-note">{tenderFixture.reviewTask.owner}</span>
            </div>
            <div>
              <p className="journey-kicker">Ready for review</p>
              <h4>Follow-up draft prepared</h4>
              <p>{tenderFixture.aiDraft.reviewState}</p>
              <div className="journey-status-row">
                <span className="journey-state">Review required</span>
                <span className="journey-unsent">{tenderFixture.aiDraft.dispatchState}</span>
              </div>
            </div>
          </aside>
        </div>
      ) : (
        <>
          <div className="journey-case-status">
            <span>{tenderFixture.stage}</span>
            <strong>Clearance not approved</strong>
          </div>
          <div className="journey-case-grid">
            <div className="journey-records">
              <h4>Outstanding work</h4>
              {tenderFixture.evidenceQueries.map((query) => (
                <article className="journey-record" key={query.reference}>
                  <div>
                    <p className="journey-reference">
                      {query.reference} · {query.bidder}
                    </p>
                    <h5>{query.issue}</h5>
                    <p>Open · Assigned evaluator</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`View sample source for ${query.reference}`}
                    aria-controls={source ? 'journey-source-panel' : undefined}
                    onClick={() => showSource(query.bidder === 'Bidder B' ? 'B' : 'C')}
                  >
                    View sample source
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </article>
              ))}
              <article className="journey-record">
                <div>
                  <p className="journey-reference">
                    {tenderFixture.reviewTask.reference} · Committee review
                  </p>
                  <h5>{tenderFixture.reviewTask.state}</h5>
                  <p>{tenderFixture.reviewTask.owner}</p>
                </div>
                <button
                  type="button"
                  aria-label="View sample source for RV-01"
                  aria-controls={source ? 'journey-source-panel' : undefined}
                  onClick={() => showSource('review')}
                >
                  View sample source
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </article>
              {source && (
                <div className="journey-source" id="journey-source-panel">
                  <p className="journey-kicker">
                    Synthetic source · {source === 'review' ? 'Task record' : 'Evidence query'}
                  </p>
                  <h4 ref={sourceHeading} tabIndex={-1}>
                    {source === 'review'
                      ? 'Outstanding review · RV-01'
                      : `Evidence query ${source}`}
                  </h4>
                  {source === 'review' ? (
                    <>
                      <p>
                        {tenderFixture.reviewTask.owner} · {tenderFixture.reviewTask.state}.
                      </p>
                      <p>
                        The two evidence queries E-B-01 and E-C-01 remain outstanding. No
                        technical-clearance decision is recorded in this sample.
                      </p>
                    </>
                  ) : (
                    bidder && (
                      <>
                        <p className="journey-source-name">
                          <FileText size={16} aria-hidden="true" />
                          {bidder.source}
                        </p>
                        {bidder.excerpt && <blockquote>“{bidder.excerpt}”</blockquote>}
                        <p>{bidder.explanation}</p>
                        <p className="journey-source-state">
                          {bidder.finding} · Awaiting reviewer decision
                        </p>
                      </>
                    )
                  )}
                </div>
              )}
            </div>
            <div className="journey-companion">
              <div className="journey-companion-title">
                <Sparkles size={20} aria-hidden="true" />
                <div>
                  <p className="journey-kicker">Companion example</p>
                  <h4>Work with the case in context.</h4>
                </div>
              </div>
              <p className="journey-companion-intro">
                Follow a fixed question, its supporting records and a draft next step.
              </p>
              {!inquiry ? (
                <>
                  <p className="journey-prompt-preview">“{workspaceExample.inquiry.question}”</p>
                  <button
                    type="button"
                    className="journey-secondary"
                    onClick={() => {
                      setInquiry(true);
                      setAnnouncement(
                        'Prewritten companion inquiry shown. No AI service was called.',
                      );
                      requestAnimationFrame(() => inquiryHeading.current?.focus());
                    }}
                    aria-expanded={false}
                  >
                    Show companion inquiry
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </>
              ) : (
                <>
                  <div className="journey-question">
                    <span>Example question</span>
                    <p>{workspaceExample.inquiry.question}</p>
                  </div>
                  <div className="journey-answer">
                    <h5 className="journey-kicker" ref={inquiryHeading} tabIndex={-1}>
                      Prewritten companion response
                    </h5>
                    <p>{workspaceExample.inquiry.answer}</p>
                    <div className="journey-sources">
                      <button type="button" onClick={() => showSource('B')}>
                        Evidence query B<ArrowRight size={13} aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => showSource('C')}>
                        Evidence query C<ArrowRight size={13} aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => showSource('review')}>
                        Outstanding review
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  {!draft && (
                    <button
                      type="button"
                      className="journey-secondary"
                      onClick={() => {
                        setDraft(true);
                        setAnnouncement(
                          'Follow-up draft example shown. Human review is pending. The communication is not sent.',
                        );
                        requestAnimationFrame(() => draftHeading.current?.focus());
                      }}
                    >
                      Show follow-up draft
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  )}
                </>
              )}
              {draft && (
                <div className="journey-draft">
                  <h5 className="journey-kicker" ref={draftHeading} tabIndex={-1}>
                    {dispatch ? 'Earlier snapshot · Draft prepared' : 'Draft example · AI-DRAFT-01'}
                  </h5>
                  <p className="journey-draft-request">“{workspaceExample.draft.request}”</p>
                  <div className="journey-status-row">
                    <span className="journey-state">Review required</span>
                    <span className="journey-unsent">Not sent</span>
                  </div>
                  <dl>
                    <div>
                      <dt>Recipient role</dt>
                      <dd>{workspaceExample.draft.recipientRole}</dd>
                    </div>
                    <div>
                      <dt>Linked task</dt>
                      <dd>{workspaceExample.draft.task}</dd>
                    </div>
                  </dl>
                  <blockquote>{workspaceExample.draft.text}</blockquote>
                  <p className="journey-small-note">
                    Human review pending. This example has not sent a communication.
                  </p>
                  {!dispatch && (
                    <button
                      type="button"
                      className="journey-secondary"
                      onClick={() => {
                        setDispatch(true);
                        setAnnouncement(
                          'A separate later dispatch example is shown. Delivery is not confirmed. Committee review remains pending and both evidence queries remain open.',
                        );
                        requestAnimationFrame(() => dispatchHeading.current?.focus());
                      }}
                    >
                      Show authorised-dispatch example
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
          {dispatch && (
            <div className="journey-dispatch">
              <div>
                <p className="journey-kicker">Separate later snapshot · Example only</p>
                <h4 ref={dispatchHeading} tabIndex={-1}>
                  After authorised dispatch
                </h4>
                <p>
                  A prewritten illustration of the recorded outcome. Revealing it does not approve
                  or send anything.
                </p>
              </div>
              <dl>
                {workspaceExample.dispatch.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="journey-dispatch-note">
                Mailbox acceptance confirms only the sample dispatch step. It does not establish
                delivery, reading, review completion, issue resolution or technical clearance.
              </p>
            </div>
          )}
        </>
      )}
      <div className="journey-permissions">
        <LockKeyhole size={15} aria-hidden="true" />
        <p>{workspaceExample.permission}</p>
      </div>
      <p className="journey-footer">
        The next step is prepared in context. The procurement decision stays with the authorised
        people.
      </p>
    </div>
  );
}
