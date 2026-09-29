import { existsSync } from 'node:fs';
import path from 'node:path';

import { validEmail } from '../shared/contact';
import { siteConfig } from '../shared/site-config';
import { operationalReview, releaseReview, requiredClaimGroups } from '../shared/release';

export function loadLocalEnvironment(projectRoot: string) {
  const envFile = path.join(projectRoot, '.env');
  if (existsSync(envFile)) {
    process.loadEnvFile(envFile);
  }
}

export function siteMode(env: NodeJS.ProcessEnv = process.env): 'preview' | 'production' {
  return env.SITE_MODE?.trim().toLowerCase() === 'production' ? 'production' : 'preview';
}

export function assertRelease(env: NodeJS.ProcessEnv = process.env) {
  if (siteMode(env) !== 'production') return;

  const blockers: string[] = [];

  if (
    !siteConfig.company.legalEntityName ||
    !siteConfig.privacy.approved ||
    !/^\d{4}-\d{2}-\d{2}$/.test(siteConfig.privacy.effectiveDate) ||
    !siteConfig.privacy.retentionSummary
  ) {
    blockers.push('legal entity and approved privacy/retention details');
  }

  if (!siteConfig.launch.indexingEnabled) {
    blockers.push('publication/indexing approval');
  }

  if (Object.values(operationalReview).some((value) => !value)) {
    blockers.push('owner, sender, delivery and publication checks');
  }

  const pending = requiredClaimGroups.filter((group) => {
    const review = releaseReview[group];
    return (
      !review ||
      !['Approved', 'Approved with qualification'].includes(review.status) ||
      !review.approver.trim() ||
      !review.evidence.trim() ||
      (review.status === 'Approved with qualification' && !review.qualification.trim())
    );
  });

  if (pending.length) {
    blockers.push(`capability review (${pending.length} groups)`);
  }

  if (blockers.length) {
    throw new Error(
      `Production publication blocked: ${blockers.join(
        '; ',
      )}. Complete shared/release.ts and shared/site-config.ts after owner review.`,
    );
  }
}

const publicEmail = (value: string | undefined) =>
  validEmail(value?.trim() || '') ? value!.trim() : '';

function allowedOrigin(value: string | undefined, mode: 'preview' | 'production') {
  try {
    const url = new URL(value || '');
    const local = ['localhost'].includes(url.hostname);

    if (
      (url.protocol !== 'https:' && !(mode === 'preview' && local && url.protocol === 'http:')) ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      url.pathname !== '/'
    ) {
      return '';
    }

    return url.origin;
  } catch {
    return '';
  }
}

export function readRuntimeConfig(env: NodeJS.ProcessEnv = process.env) {
  assertRelease(env);

  const mode = siteMode(env);

  const rawPort = env.PORT?.trim() || '3000';
  const port = Number(rawPort);

  if (!/^\d+$/.test(rawPort) || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
  }

  const rawHops = env.TRUST_PROXY_HOPS?.trim() || '0';
  const proxyHops = Number(rawHops);

  if (!/^\d+$/.test(rawHops) || !Number.isInteger(proxyHops) || proxyHops > 10) {
    throw new Error('TRUST_PROXY_HOPS must be an integer between 0 and 10.');
  }

  const requested = env.CONTACT_ENABLED?.trim().toLowerCase() === 'true';

  const origin = mode === 'preview' ? 'http://localhost:3000' : env.CONTACT_ALLOWED_ORIGIN;

  const contactEmail = publicEmail(env.CONTACT_TO_EMAIL);
  const privacyEmail = publicEmail(env.PRIVACY_CONTACT_EMAIL);
  const termsEmail = publicEmail(env.TERMS_EMAIL);
  const from = publicEmail(env.CONTACT_FROM_EMAIL);
  const to = mode === 'production' ? contactEmail : publicEmail(env.CONTACT_TEST_TO_EMAIL);

  const smtpHost = env.SMTP_HOST?.trim() || '';
  const rawSmtpPort = env.SMTP_PORT?.trim() || '587';
  const smtpPort = Number(rawSmtpPort);
  const smtpUser = env.SMTP_USER?.trim() || '';
  const smtpPass = env.SMTP_PASS || '';

  if (
    !/^\d+$/.test(rawSmtpPort) ||
    !Number.isInteger(smtpPort) ||
    smtpPort < 1 ||
    smtpPort > 65535
  ) {
    throw new Error('SMTP_PORT must be an integer between 1 and 65535.');
  }

  const smtp = {
    host: smtpHost,
    port: smtpPort,
    user: smtpUser,
    pass: smtpPass,
  };

  const smtpConfigured = Boolean(smtp.host && smtp.port && smtp.user);

  const enabled =
    mode === 'preview'
      ? Boolean(origin && from && to && smtpConfigured)
      : Boolean(
          requested &&
            origin &&
            from &&
            to &&
            smtpConfigured &&
            privacyEmail &&
            origin === siteConfig.canonicalOrigin,
        );

  if (mode === 'production' && !enabled) {
    throw new Error(
      'Production enquiries require enabled delivery, approved origin, email addresses and SMTP configuration.',
    );
  }

  return {
    mode,
    port,
    host:
      env.HOST?.trim() || mode === 'production' || env.RAILWAY_ENVIRONMENT ? env.HOST : 'localhost',
    proxyHops,
    publicContact: {
      enabled,
      testMode: enabled && mode === 'preview',
      contactEmail,
      privacyEmail,
      termsEmail,
    },
    delivery: {
      enabled,
      origin,
      from,
      to,
      smtp,
    },
  };
}

export type RuntimeConfig = ReturnType<typeof readRuntimeConfig>;
