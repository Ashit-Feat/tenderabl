import { siteConfig } from '../../../shared/site-config';

export const messaging = {
  name: siteConfig.name,
  descriptor: 'AI-powered tender management for procurement teams',
  headline: 'Move complex tenders forward.',
  supportingLine:
    'Prepare tenders, evaluate bids, manage approvals and track progress in one workspace.',
  audience: 'For Indian PSUs and enterprise procurement teams.',
  cta: 'Request a Product Walkthrough',
  ctaHref: '/get-started#request-walkthrough',
  launchNote: 'Approaching launch. Product walkthrough and implementation discussions are open.',
  signOff: ['PEOPLE IN CONTROL.', 'AI THAT WORKS.'],
} as const;

export const navigation = [
  { label: 'Platform', href: '/platform' },
  { label: 'Workspaces', href: '/workspaces' },
  { label: 'AI & Human Control', href: '/ai-and-control' },
  { label: 'For Indian PSUs', href: '/public-sector' },
  { label: 'Integrations', href: '/integrations' },
] as const;

export type PageMetaEntry = {
  title: string;
  description: string;
  /** Absolute canonical URL for this page. */
  url: string;
  /** Absolute URL of the og:image / twitter:image for this page. Leave '' to fall back to the site default image. */
  ogImage: string;
};

export const pageMeta: Record<string, PageMetaEntry> = {
  '/': {
    title: 'Tenderabl | AI-Powered Tender Management',
    description:
      'Move complex tenders forward with Tenderabl. Prepare tenders, evaluate bids, manage approvals, and track progress in one workspace for Indian PSUs & enterprises.',
    url: 'https://tenderabl.featsystems.ai',
    ogImage: 'https://tenderabl.featsystems.ai/tenderabl_og_img/tenderabl-og.jpg',
  },
  '/get-started': {
    title: 'Tenderabl | Request a Product Walkthrough',
    description:
      'Explore Tenderabl and discuss the workflows, configuration, integrations, and enhancements your organisation needs.',
    url: 'https://tenderabl.featsystems.ai/get-started',
    ogImage: 'https://tenderabl.featsystems.ai/tenderabl_og_img/tenderabl-get-started-og.jpg',
  },
  '/platform': {
    title: 'Tenderabl | Tender Management Platform',
    description:
      'From preparation through post-award, manage requisitions, estimation, tender preparation, bid evaluation, award, and monitoring through completion with Tenderabl.',
    url: 'https://tenderabl.featsystems.ai/platform',
    ogImage: 'https://tenderabl.featsystems.ai/tenderabl_og_img/tenderabl-platform-og.jpg',
  },
  '/workspaces': {
    title: 'Tenderabl | Role-Based Tender Workspaces & AI Companion',
    description:
      'See what is pending and who needs to act. Connect priorities, tender context, evidence, and AI assistance within your permissions and approval controls.',
    url: 'https://tenderabl.featsystems.ai/workspaces',
    ogImage: 'https://tenderabl.featsystems.ai/tenderabl_og_img/tenderabl-workspaces-og.jpg',
  },
  '/ai-and-control': {
    title: 'Tenderabl | AI Assistance & Human Control',
    description:
      'AI assistance for tendering: document extraction, drafting, bid review, and source-backed answers, with human review and authorised approvals.',
    url: 'https://tenderabl.featsystems.ai/ai-and-control',
    ogImage: 'https://tenderabl.featsystems.ai/tenderabl_og_img/tenderabl-ai-assistance-with-accountability-og.jpg',
  },
  '/public-sector': {
    title: 'Tenderabl | Tender Management for Indian PSUs',
    description:
      'Explore AI-powered tender management for Indian public sector procurement, with configurable workflows, committee reviews, and linked decision records.',
    url: 'https://tenderabl.featsystems.ai/public-sector',
    ogImage: 'https://tenderabl.featsystems.ai/tenderabl_og_img/tenderabl-public-sector-og.jpg',
  },
  '/integrations': {
    title: 'Tenderabl | Integrations & Deployment',
    description:
      'Discuss Tenderabl’s fit with ERP, procurement portals, identity and enterprise services, including integration and deployment requirements.',
    url: 'https://tenderabl.featsystems.ai/integrations',
    ogImage: 'https://tenderabl.featsystems.ai/tenderabl_og_img/tenderabl-integration-og.jpg',
  },
  '/privacy': {
    title: 'Tenderabl | Privacy Notice',
    description:
      'Learn how Tenderabl handles personal information collected through the website and product enquiries.',
    url: 'https://tenderabl.featsystems.ai/privacy',
    ogImage: 'https://tenderabl.featsystems.ai/tenderabl_og_img/tenderabl-privacy-og.jpg',
  },
  '/terms': {
    title: 'Tenderabl | Website Terms',
    description: 'Terms & conditions for using the Tenderabl product website.',
    url: 'https://tenderabl.featsystems.ai/terms',
    ogImage: 'https://tenderabl.featsystems.ai/tenderabl_og_img/tenderabl-terms-og.jpg',
  },
  '/404': {
    title: 'Page Not Found — Tenderabl',
    description: 'Return to the Tenderabl website to explore the platform.',
    url: 'https://tenderabl.featsystems.ai/404',
    ogImage: 'https://tenderabl.featsystems.ai/tenderabl_og_img/tenderabl-get-started-og.jpg',
  },
};

export const workflowSummary = [
  { verb: 'Prepare', caption: 'with confidence' },
  { verb: 'Evaluate', caption: 'objectively' },
  { verb: 'Approve', caption: 'with control' },
  { verb: 'Monitor', caption: 'through completion' },
] as const;

export const lifecycle = [
  {
    title: 'Requisition & Estimation',
    text: 'Validate requirements, review reference data and prepare controlled estimates.',
  },
  {
    title: 'Tender Preparation',
    text: 'Assemble documents, route approvals and manage publication records and changes.',
  },
  {
    title: 'Evaluation & Negotiation',
    text: 'Review evidence, compare bids, manage clarifications and record committee decisions.',
  },
  {
    title: 'Award & Contracting',
    text: 'Prepare award records, issue acceptance documents and coordinate contract handover.',
  },
  {
    title: 'Monitor through completion',
    text: 'Track post-award obligations, milestones, securities, performance and closure.',
  },
] as const;