import { contactRules } from '../shared/contact';

export type RetryRecord = { fingerprint: string; capturedAt: number; accepted: boolean };
export interface ContactStore {
  rate(key: string, limit: number, seconds: number): Promise<boolean>;
  reserve(
    id: string,
    fingerprint: string,
    now: number,
  ): Promise<{ record: RetryRecord; created: boolean }>;
  accept(id: string, fingerprint: string): Promise<void>;
  close?(): Promise<void>;
}

/** Single-process in-memory store: bounded TTLs; stores keyed digests and delivery state, never enquiry contents. */
export function createContactStore(): ContactStore {
  const rates = new Map<string, { count: number; expiresAt: number }>();
  const requests = new Map<string, { record: RetryRecord; expiresAt: number }>();
  return {
    rate: (key, limit, seconds) => {
      const now = Date.now();
      const entry = rates.get(key);
      if (!entry || entry.expiresAt <= now) {
        rates.set(key, { count: 1, expiresAt: now + seconds * 1000 });
        return Promise.resolve(true);
      }
      entry.count += 1;
      return Promise.resolve(entry.count <= limit);
    },
    reserve: (id, fingerprint, now) => {
      const existing = requests.get(id);
      if (existing && existing.expiresAt > Date.now())
        return Promise.resolve({ record: existing.record, created: false });
      const record: RetryRecord = { fingerprint, capturedAt: now, accepted: false };
      requests.set(id, {
        record,
        expiresAt: now + contactRules.recordLifetimeSeconds * 1000,
      });
      return Promise.resolve({ record, created: true });
    },
    accept: (id, fingerprint) => {
      const existing = requests.get(id);
      if (!existing || existing.expiresAt <= Date.now())
        return Promise.reject(new Error('Unable to update retry record.'));
      if (existing.record.fingerprint !== fingerprint)
        return Promise.reject(new Error('Unable to update retry record.'));
      existing.record.accepted = true;
      return Promise.resolve();
    },
    close: () => {
      rates.clear();
      requests.clear();
      return Promise.resolve();
    },
  };
}
