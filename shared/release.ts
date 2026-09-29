/** INTERNAL: server/build use only. Source references and review notes live in docs/content-review.md. */
export const requiredClaimGroups = [
  'connected_lifecycle',
  'requisition_estimation',
  'tender_preparation',
  'evidence_review',
  'missing_evidence',
  'commercial_evaluation',
  'committee_controls',
  'award_records',
  'post_award_disposal',
  'work_inbox',
  'connected_role_case_workspaces',
  'contextual_companion_inquiry',
  'companion_investigation',
  'companion_drafting',
  'companion_actions',
  'ai_work_visibility',
  'integrations',
  'deployment_ai_controls',
  'public_sector_fit',
  'ai_quality_measurement',
  'workspace_role_buyer',
  'workspace_role_evaluator',
  'workspace_role_contract_owner',
  'workspace_role_approver',
  'workspace_role_procurement_leader',
] as const;
export type ClaimGroup = (typeof requiredClaimGroups)[number];
export type ClaimReview = {
  status: 'Needs review' | 'Approved' | 'Approved with qualification' | 'Withhold';
  approver: string;
  evidence: string;
  /** Exact qualification that must be present in generated public HTML. */
  qualification: string;
};
export const releaseReview: Record<ClaimGroup, ClaimReview> = Object.fromEntries(
  requiredClaimGroups.map((group) => [
    group,
    { status: 'Needs review', approver: '', evidence: '', qualification: '' },
  ]),
) as Record<ClaimGroup, ClaimReview>;
/** Owner-operated checks: implementing the adapter does not verify delivery or legal approval. */
export const operationalReview = {
  brandAndPublicationRightsConfirmed: false,
  launchWordingConfirmed: false,
  enquiryOwnerAndAccessConfirmed: false,
  senderVerified: false,
  controlledDeliveryTestPassed: false,
} as const;
