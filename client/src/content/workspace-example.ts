import { tenderFixture } from './fixtures';

/** Fixed, invented copy for the connected workspace illustration. No live records. */
export const workspaceExample = {
  label: 'Illustrative workflow · Synthetic data · No live actions',
  role: 'Buyer',
  permission:
    'This sample buyer is an authorised participant in the technical evaluation. Commercial information and unopened prices are not shown.',
  inquiry: {
    question: 'What is holding up technical clearance?',
    answer:
      'Two evidence queries and one committee review remain open in this sample. One certificate does not identify the maintenance scope; another bidder has no supporting certificate in the sample. The assigned committee review is also pending.',
  },
  draft: {
    request: 'Prepare a follow-up for the outstanding review.',
    text: `Please review the outstanding technical evaluation for ${tenderFixture.reference}. Two evidence queries remain open. Record your review against the assigned task and follow the approved clarification process for any unresolved evidence.`,
    recipientRole: tenderFixture.reviewTask.owner,
    task: tenderFixture.reviewTask.reference,
  },
  dispatch: [
    { label: 'Human review', value: 'Recorded in this later example' },
    { label: 'Required authorisation', value: 'Recorded in this later example' },
    { label: 'Dispatch', value: 'Accepted by the approved mailbox' },
    { label: 'Delivery', value: 'Not confirmed' },
    { label: 'Committee review RV-01', value: 'Still pending' },
    { label: 'Evidence queries E-B-01 / E-C-01', value: 'Still open' },
    { label: 'Technical clearance', value: 'Not approved' },
  ],
} as const;

export const workspaceRoles = [
  {
    name: 'Buyer',
    text: 'Tender progress, missing contributions, clarifications and work awaiting other teams.',
    inquiry: 'What is holding up this tender?',
  },
  {
    name: 'Evaluator',
    text: 'Assigned criteria, submitted evidence, unresolved findings and reviews to complete.',
    inquiry: 'Which evidence supports this finding?',
  },
  {
    name: 'Approver',
    text: 'Pending decisions, supporting notes, required reviews and return history.',
    inquiry: 'What is still outstanding before this can be approved?',
  },
  {
    name: 'Contract owner',
    text: 'Milestones, guarantees, obligations and recorded execution issues.',
    inquiry: 'Which obligations need attention this week?',
  },
  {
    name: 'Procurement leader',
    text: 'Authorised portfolio status, ageing and cases needing intervention.',
    inquiry: 'Which cases are overdue, and what reasons are recorded?',
  },
] as const;
