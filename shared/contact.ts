/** Stable form rules shared by the browser and server. Never put credentials here. */
export const contactRules = {
  maxLength: { name: 120, email: 254, organisation: 180, message: 2000 },
  retryWindowMs: 23 * 60 * 60 * 1000,
  providerTimeoutMs: 12_000,
  browserTimeoutMs: 20_000,
  storeTimeoutMs: 3_000,
  recordLifetimeSeconds: 24 * 60 * 60,
  rateWindowSeconds: 15 * 60,
  requestsPerIp: 30,
  submissionsPerIp: 5,
  submissionsPerEmail: 3,
  globalSubmissionsPerHour: 100,
} as const;
export const contactRoles = [
  'Procurement',
  'Technical / Evaluation',
  'Finance',
  'Contract Owner / EIC',
  'IT / Security',
  'Management / Approver',
  'Audit / Vigilance',
  'Other',
] as const;
export const contactInterests = [
  'Workspaces / AI Companion',
  'Requisition / Estimation',
  'Tender Preparation',
  'Bid Evaluation',
  'Award / Post-Award',
  'Integrations / Deployment',
  'General Product Fit',
] as const;
export const contactPages = [
  '/',
  '/platform',
  '/workspaces',
  '/ai-and-control',
  '/public-sector',
  '/integrations',
  '/get-started',
] as const;

/** Free / personal email providers not accepted as a work email. */
export const blockedEmailDomains = [
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'yahoo.in',
  'ymail.com',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'msn.com',
  'icloud.com',
  'me.com',
  'aol.com',
  'rediffmail.com',
  'protonmail.com',
  'proton.me',
  'gmx.com',
  'zoho.com',
  'yandex.com',
  'mail.com',
] as const;

const NAME_PATTERN = /^[A-Za-z][A-Za-z\s'-]*$/;
const ORGANISATION_PATTERN = /^[A-Za-z0-9][A-Za-z0-9\s.,&'-]*$/;

export type ContactFields = {
  name: string;
  email: string;
  organisation: string;
  role: string;
  interests: string[];
  message: string;
  website: string;
};
export type ContactRequest = ContactFields & { requestId: string; startedAt: number; page: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;
export type PublicContact = {
  enabled: boolean;
  testMode: boolean;
  contactEmail: string;
  privacyEmail: string;
  termsEmail: string;
};
export function validEmail(value: string) {
  const [local, domain] = value.split('@');
  return (
    Boolean(local && domain) &&
    local.length <= 64 &&
    !local.startsWith('.') &&
    !local.endsWith('.') &&
    !local.includes('..') &&
    domain.split('.').every((label) => label.length <= 63) &&
    value.length <= contactRules.maxLength.email &&
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)+$/.test(
      value,
    )
  );
}
export function isWorkEmailDomain(value: string) {
  const domain = value.split('@')[1]?.toLowerCase().trim();
  if (!domain) return false;
  return !blockedEmailDomains.includes(domain as (typeof blockedEmailDomains)[number]);
}
export function validateContact(value: unknown): { data?: ContactFields; errors: ContactErrors } {
  const errors: ContactErrors = {};
  const input =
    value && typeof value === 'object' && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : {};
  const read = (key: 'name' | 'email' | 'organisation' | 'message', required = false) => {
    const value = input[key];
    if (value === undefined && !required) return '';
    if (typeof value !== 'string') {
      errors[key] =
        key === 'name'
          ? 'Please enter your full name.'
          : key === 'email'
            ? 'Please enter your work email address.'
            : key === 'organisation'
              ? 'Please enter your organisation name.'
              : `Enter your ${key}.`;
      return '';
    }
    const text = value.trim();
    if (required && !text) {
      errors[key] =
        key === 'name'
          ? 'Please enter your full name.'
          : key === 'email'
            ? 'Please enter your work email address.'
            : key === 'organisation'
              ? 'Please enter your organisation name.'
              : `Enter your ${key}.`;
      return text;
    }
    if (text.length > contactRules.maxLength[key]) {
      errors[key] = `Use ${contactRules.maxLength[key]} characters or fewer.`;
      return text;
    }
    if (
      (key === 'message'
        ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/
        : /[\u0000-\u001F\u007F]/
      ).test(text)
    ) {
      errors[key] = 'Remove unsupported control characters.';
      return text;
    }
    if (key === 'name' && text && (text.length < 2 || !NAME_PATTERN.test(text))) {
      errors.name = 'Please enter a valid full name.';
    }
    if (key === 'organisation' && text && (text.length < 2 || !ORGANISATION_PATTERN.test(text))) {
      errors.organisation = 'Please enter a valid organisation name.';
    }
    return text;
  };
  const name = read('name', true),
    email = read('email', true),
    organisation = read('organisation', true),
    message = read('message');
  if (!errors.email && email) {
    if (!validEmail(email)) errors.email = 'Please enter a valid work email address.';
    else if (!isWorkEmailDomain(email))
      errors.email = 'Please use your work email address, not a personal email provider.';
  }
  const role = input.role ?? '';
  if (
    typeof role !== 'string' ||
    (role !== '' && !contactRoles.includes(role as (typeof contactRoles)[number]))
  )
    errors.role = 'Choose a role from the list.';
  const interests = input.interests ?? [];
  if (
    !Array.isArray(interests) ||
    interests.length > contactInterests.length ||
    interests.some(
      (item) =>
        typeof item !== 'string' ||
        !contactInterests.includes(item as (typeof contactInterests)[number]),
    ) ||
    new Set(interests).size !== interests.length
  )
    errors.interests = 'Choose interests from the list.';
  const website = input.website ?? '';
  if (typeof website !== 'string' || website.length > 200)
    errors.website = 'Unable to process this request.';
  return Object.keys(errors).length
    ? { errors }
    : {
        errors,
        data: {
          name,
          email,
          organisation,
          message,
          role: role as string,
          interests: interests as string[],
          website: website as string,
        },
      };
}
