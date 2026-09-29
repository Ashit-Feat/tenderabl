/** Public-safe, invented records shared by the website's product illustrations. */
export const tenderFixture = {
  reference: 'DEMO-TND-001',
  title: 'Industrial pump maintenance services',
  stage: 'Technical evaluation',
  criterion: 'Submit one completion certificate for comparable maintenance work.',
  evidenceQueries: [
    {
      reference: 'E-B-01',
      bidder: 'Bidder B',
      issue: 'Certificate scope unclear',
      state: 'Open',
    },
    {
      reference: 'E-C-01',
      bidder: 'Bidder C',
      issue: 'Supporting certificate absent',
      state: 'Open',
    },
  ],
  reviewTask: {
    reference: 'RV-01',
    state: 'Pending technical review',
    owner: 'Assigned technical reviewer',
  },
  aiDraft: {
    reference: 'AI-DRAFT-01',
    state: 'Draft prepared',
    reviewState: 'Human review pending',
    dispatchState: 'Not sent',
  },
} as const;

export const evidenceBidders = [
  {
    id: 'A',
    name: 'Bidder A',
    finding: 'Met',
    summary: 'A sample certificate names comparable maintenance work.',
    explanation:
      'The sample certificate identifies industrial pump maintenance work and confirms completion. The finding is awaiting human review.',
    source: 'Completion certificate A — Sample.pdf, page 3',
    excerpt: 'Industrial pump maintenance work was completed on 18 May 2025.',
    reviewState: 'Pending review',
    reviewerNote: null,
  },
  {
    id: 'B',
    name: 'Bidder B',
    finding: 'Clarification Required',
    summary: 'A sample certificate does not identify the maintenance scope.',
    explanation:
      'The certificate confirms completion, but the submitted excerpt does not identify the maintenance scope.',
    source: 'Completion certificate — Sample.pdf, page 7',
    excerpt: 'The assigned maintenance work was completed on 18 May 2025.',
    reviewState: 'Pending review',
    reviewerNote:
      'Request a clarification identifying the maintenance scope covered by the certificate, subject to the approved clarification process.',
  },
  {
    id: 'C',
    name: 'Bidder C',
    finding: 'Clarification Required',
    summary: 'No supporting certificate is included in this sample.',
    explanation:
      'No supporting certificate is included in this sample. The authorised evaluator must review the finding and record the next step.',
    source: 'No supporting source in this sample',
    excerpt: null,
    reviewState: 'Pending review',
    reviewerNote: null,
  },
] as const;

export type BidderId = (typeof evidenceBidders)[number]['id'];
