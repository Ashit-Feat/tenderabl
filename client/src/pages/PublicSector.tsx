import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, FileCheck2, ListChecks, Users } from 'lucide-react';
import {
  CapabilityGrid,
  PageClosing,
  PageHero,
  PageMenu,
  SectionHeading,
} from '../components/PageSections';
import SystemsMap from '../components/SystemsMap';

const controls = [
  {
    title: 'Approval authority',
    text: 'Configure approval routes and value-based responsibilities around your Delegation of Authority.',
  },
  {
    title: 'Committee working',
    text: 'Coordinate nominated members, individual reviews, quorum requirements, sign-offs and recorded dissent.',
  },
  {
    title: 'Role-based working',
    text: 'Bring relevant tasks, evidence and pending contributions into each person’s authorised workspace.',
  },
  {
    title: 'Confidentiality',
    text: 'Restrict estimates, evaluation material and price information according to role and the approved opening process.',
  },
  {
    title: 'Tender-specific rules',
    text: 'Apply the relevant criteria, evaluation method, checklists and document requirements to each tender.',
  },
  {
    title: 'Audit and vigilance review',
    text: 'Keep documents, correspondence, versions and approval history linked for authorised inspection.',
  },
];

export default function PublicSector() {
  return (
    <>
      <PageHero
        eyebrow="For Indian public sector undertakings"
        title="AI-powered procurement, within your approval framework."
        description="Connect tender preparation, committee evaluation and award records while preserving the responsibilities, policies and approvals that govern your organisation’s procurement process."
      >
        <div className="authority-map">
          <p className="eyebrow">Your framework, connected</p>
          <div>
            <ListChecks aria-hidden="true" size={24} />
            <span>
              <strong>Approval authority</strong>
              <small>Roles, limits and the required route</small>
            </span>
          </div>
          <ArrowDown className="authority-arrow" size={20} aria-hidden="true" />
          <div>
            <Users aria-hidden="true" size={24} />
            <span>
              <strong>Committee review</strong>
              <small>Evidence, contributions and sign-offs</small>
            </span>
          </div>
          <ArrowDown className="authority-arrow" size={20} aria-hidden="true" />
          <div>
            <FileCheck2 aria-hidden="true" size={24} />
            <span>
              <strong>Recorded decision</strong>
              <small>Linked records for authorised review</small>
            </span>
          </div>
          <p className="diagram-note">Configured around your organisation’s approved process.</p>
        </div>
      </PageHero>
      <PageMenu
        items={[
          { id: 'organisational-controls', label: 'Organisational controls' },
          { id: 'policy-checks', label: 'Policy checks' },
          { id: 'procurement-coverage', label: 'Procurement coverage' },
          { id: 'existing-systems', label: 'Existing systems' },
        ]}
      />
      <section id="organisational-controls" className="detail-section">
        <div className="container">
          <SectionHeading
            eyebrow="Defined responsibility"
            title="Fit the workflow to how your organisation authorises work."
          >
            <p>
              Keep accountability visible as a procurement case moves between users, committees and
              approving authorities.
            </p>
          </SectionHeading>
          <CapabilityGrid items={controls} />
          <Link className="text-link detail-link" to="/workspaces">
            See Workspaces & AI Companion <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section id="policy-checks" className="detail-section detail-tint">
        <div className="container detail-split">
          <SectionHeading
            eyebrow="Policy in context"
            title="Make applicable policy checks part of the workflow."
          >
            <p>
              Configure tender checklists, declarations, qualification criteria and preference
              calculations using the policy versions approved for your organisation and tender.
            </p>
            <p>
              Relevant areas may include MSE provisions, Make in India, startup provisions,
              integrity pacts and other applicable requirements. Their use depends on the tender,
              approved policy and supporting evidence.
            </p>
          </SectionHeading>
          <div className="policy-record">
            <p className="eyebrow">The basis for each check</p>
            <ol>
              {[
                [
                  'Approved policy version',
                  'The policy selected by the organisation’s authorised owners.',
                ],
                [
                  'Tender-specific criteria',
                  'The declarations, requirements and evaluation method for this tender.',
                ],
                [
                  'Supporting evidence',
                  'The submitted records and the conclusion of the authorised reviewer.',
                ],
              ].map(([title, text], i) => (
                <li key={title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="diagram-note">
              Policy applicability is validated by your authorised policy owners.
            </p>
          </div>
        </div>
      </section>
      <section id="procurement-coverage" className="detail-section">
        <div className="container">
          <SectionHeading
            eyebrow="Shared foundation"
            title="A common foundation across procurement categories."
          >
            <p>
              Adapt templates, evaluation structures and approval routes to the relevant procurement
              category. Keep shared records, access controls and audit history across the process.
            </p>
          </SectionHeading>
          <ul className="category-list">
            {[
              'Goods',
              'Services',
              'Works',
              'Consultancy',
              'Annual maintenance contracts',
              'Rate contracts',
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="detail-note">
            <p>Disposal follows its own initiation, valuation, approval and closure route.</p>
            <Link className="text-link" to="/platform#disposal">
              Explore disposal workflows <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section id="existing-systems" className="detail-section detail-tint">
        <div className="container">
          <SectionHeading
            eyebrow="Clear system ownership"
            title="Complement your ERP and approved procurement portals."
          >
            <p>
              Tenderabl manages the internal procurement workflow and its supporting records. Your
              ERP remains the transaction system of record, while supplier participation stays with
              the approved procurement portal.
            </p>
          </SectionHeading>
          <SystemsMap />
          <p className="detail-following">
            Integration discussions cover the required operations, available access and authorised
            exchange method for each system.
          </p>
          <Link className="text-link detail-link" to="/integrations">
            Explore Integrations & Deployment <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="detail-section">
        <div className="container detail-split enterprise-fit">
          <SectionHeading
            eyebrow="Beyond public sector"
            title="The same approach for other Indian enterprises."
          />
          <p>
            Tenderabl is also intended for enterprise procurement teams that need structured
            preparation, evidence-backed evaluation and controlled approvals. Discuss your
            organisation’s process rather than adopting another customer’s rules unchanged.
          </p>
        </div>
      </section>
      <PageClosing title="Map Tenderabl to your procurement framework.">
        <p>
          Discuss your tender categories, approval structure, evaluation process and system
          landscape in a product walkthrough.
        </p>
      </PageClosing>
    </>
  );
}
