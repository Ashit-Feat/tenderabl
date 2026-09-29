import { Link } from 'react-router-dom';
import { ArrowRight, CircleCheck, Clock3, FileWarning } from 'lucide-react';
import {
  CapabilityGrid,
  PageClosing,
  PageHero,
  PageMenu,
  SectionHeading,
} from '../components/PageSections';
import SystemsMap from '../components/SystemsMap';

const exchanges = [
  [
    'ERP',
    'SAP',
    'Approved requisitions, masters and history; award or contract handoff; post-award status and approved updates.',
  ],
  [
    'Procurement portals',
    'GeM, CPPP and applicable e-procurement portals',
    'Publication references, queries, corrigenda, authorised bid intake and outcome records.',
  ],
  [
    'Verification sources',
    'GST, MCA, Udyam and ICAI/UDIN',
    'Permitted credential checks, dated results, supporting evidence and review exceptions.',
  ],
  [
    'Identity and communication',
    'Enterprise identity, email, Microsoft Teams and notification services',
    'Authentication, role mapping, record-linked correspondence, meetings and alerts.',
  ],
  [
    'Auctions and market data',
    'Designated auction platforms and approved rate/index sources',
    'Auction outcomes, disposal exchanges and attributable market inputs.',
  ],
  [
    'Operational services',
    'Security monitoring, backup and recovery systems',
    'Approved logging, monitoring and recovery interfaces.',
  ],
];
const deployment = [
  {
    title: 'Application and data',
    text: 'Hosting location, databases, document storage, retention and residency requirements.',
  },
  {
    title: 'AI processing',
    text: 'Approved services, permitted information, processing location, retention and provider arrangements.',
  },
  {
    title: 'Identity and permissions',
    text: 'Authentication, role mapping, privileged access and record confidentiality.',
  },
  {
    title: 'Operations',
    text: 'Logging, monitoring, backup, recovery, upgrades and support responsibilities.',
  },
  {
    title: 'Implementation assurance',
    text: 'Integration testing, representative workflow validation and agreed acceptance evidence.',
  },
];

export default function Integrations() {
  return (
    <>
      <PageHero
        eyebrow="System and implementation fit"
        title="Connect procurement work without replacing your core systems."
        description="Bring the relevant records and approved handoffs into Tenderabl while keeping clear ownership across your ERP, procurement portals and enterprise services."
        ctaLabel="Discuss Your Integration Requirements"
      />
      <PageMenu
        items={[
          { id: 'system-boundaries', label: 'System boundaries' },
          { id: 'exchanges', label: 'Systems & exchanges' },
          { id: 'handoff-reliability', label: 'Handoff reliability' },
          { id: 'deployment-security', label: 'Deployment & security' },
        ]}
      />
      <section id="system-boundaries" className="detail-section">
        <div className="container">
          <SectionHeading
            eyebrow="Ownership before connectivity"
            title="Three clear responsibilities."
          >
            <p>
              Define which system owns each record and the approved operation that moves information
              between them.
            </p>
          </SectionHeading>
          <SystemsMap />
        </div>
      </section>
      <section id="exchanges" className="detail-section detail-tint">
        <div className="container">
          <SectionHeading
            eyebrow="Agree the scope"
            title="Plan the connections your workflows require."
          >
            <p>
              These are relevant systems and exchanges to assess during implementation. Each
              connection is scoped around the access and operations available to your organisation.
            </p>
          </SectionHeading>
          <div className="exchange-list">
            <div className="exchange-column-head" aria-hidden="true">
              <span>Area</span>
              <span>Systems to discuss</span>
              <span>Exchanges to assess</span>
            </div>
            {exchanges.map(([area, systems, text]) => (
              <article className="exchange-row" key={area}>
                <h3>{area}</h3>
                <div>
                  <span className="exchange-mobile-label">Systems to discuss</span>
                  <p>{systems}</p>
                </div>
                <div>
                  <span className="exchange-mobile-label">Exchanges to assess</span>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="integration-qualification">
            Integration scope depends on the supported operations, available access and approved
            exchange method for each system. Where direct APIs are unavailable, an authorised
            structured-file or assisted exchange may be appropriate.
          </p>
        </div>
      </section>
      <section id="handoff-reliability" className="detail-section">
        <div className="container detail-split">
          <SectionHeading
            eyebrow="Outcomes matter"
            title="Make handoffs visible, including the exceptions."
          >
            <p>
              Track transfer outcomes and external references, identify failed exchanges and support
              the agreed correction, retry and reconciliation process.
            </p>
            <p>
              A request sent to another system is not yet a confirmed business result. Keep pending
              or unconfirmed outcomes visible until the required response or reconciliation is
              recorded.
            </p>
          </SectionHeading>
          <div className="handoff-states">
            <p className="eyebrow">A shared understanding of the outcome</p>
            {[
              [
                Clock3,
                'Pending confirmation',
                'The request is recorded; the external outcome is still awaited.',
              ],
              [
                FileWarning,
                'Needs attention',
                'A failed or unconfirmed exchange remains visible for the agreed follow-up.',
              ],
              [
                CircleCheck,
                'Confirmed outcome',
                'The required response or reconciliation provides the external reference.',
              ],
            ].map(([Icon, title, text]) => {
              const StateIcon = Icon as typeof Clock3;
              return (
                <article key={title as string}>
                  <StateIcon size={24} aria-hidden="true" />
                  <div>
                    <h3>{title as string}</h3>
                    <p>{text as string}</p>
                  </div>
                </article>
              );
            })}
            <p className="diagram-note">
              Illustrative process states, not a live connection status.
            </p>
          </div>
        </div>
      </section>
      <section id="deployment-security" className="detail-section detail-dark">
        <div className="container">
          <SectionHeading
            eyebrow="Deployment and security"
            title="Define the deployment around your operating requirements."
          >
            <p>
              Review the application and data location, AI-processing boundary, identity integration
              and operational responsibilities with your IT and security teams. Agree the supported
              deployment and implementation scope before making commitments.
            </p>
          </SectionHeading>
          <CapabilityGrid items={deployment} />
          <Link className="text-link detail-link" to="/ai-and-control">
            Explore AI & Human Control <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <PageClosing title="Bring your system landscape to the discussion.">
        <p>
          Share a high-level view of your ERP, procurement portals and deployment requirements. We
          will use it to focus the walkthrough and fit assessment.
        </p>
      </PageClosing>
    </>
  );
}
