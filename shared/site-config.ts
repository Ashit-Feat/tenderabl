/**
 * Stable website settings: edit here and rebuild when they change.
 * Deployment-specific settings and secrets belong in .env / Railway variables.
 * Shared by website content and build checks; launch-only settings remain inactive
 * while the website is a private preview.
 */
export const siteConfig = {
  name: 'Tenderabl',
  canonicalOrigin: 'https://tenderabl.featsystems.ai',

  company: {
    displayName: 'Tenderabl',
    address:
      '5th Floor 501, Lukhi Empire, Main Swami Vivekananda Marg, Dahisar East, Mumbai, Maharashtra 400068, India',
    // TODO: Confirm the registered entity name for the final legal notice.
    legalEntityName: '',
  },

  launch: {
    stage: 'approaching-launch', // approaching-launch | launched
    // Enable after launch review; SITE_MODE must also be production.
    indexingEnabled: false,
  },

  privacy: {
    // TODO: Final notice date (YYYY-MM-DD) and actual enquiry/email retention.
    effectiveDate: '',
    retentionSummary: '',
    // Confirm that the adapted Tenderabl notice matches the deployed data handling.
    approved: false,
  },

  // Optional analytics are disabled; no provider is selected.
  analytics: {
    enabled: false,
    provider: '',
    siteId: '',
    scriptUrl: '',
  },
} as const;

// Product capability reviews remain in internal content records.
// This file contains no credentials or blanket product-approval switch.
