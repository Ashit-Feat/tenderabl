/** Local UI-review harness. No real keys, Redis connections or email requests. Never deployed. */
import path from 'node:path';
import { createApp } from '../server/app';
import { readRuntimeConfig } from '../server/config';
import type { ContactStore, RetryRecord } from '../server/contact-store';

const scenario =
  process.argv.find((value) => value.startsWith('--scenario='))?.slice(11) || 'retry';
if (!['retry', 'accepted', 'failure', 'rate-limit'].includes(scenario))
  throw new Error('Unknown review scenario.');
const port = 3102;
const config = readRuntimeConfig({
  SITE_MODE: 'preview',
  PORT: String(port),
  HOST: '127.0.0.1',
  CONTACT_ENABLED: 'true',
  CONTACT_ALLOWED_ORIGIN: `http://localhost:${port}`,
  CONTACT_FROM_EMAIL: 'synthetic-sender@example.com',
  CONTACT_TEST_TO_EMAIL: 'synthetic-inbox@example.com',
  CONTACT_TO_EMAIL: 'review@example.com',
  PRIVACY_CONTACT_EMAIL: 'review@example.com',
  RESEND_API_KEY: 'HARNESS-NO-REAL-KEY',
});
const records = new Map<string, RetryRecord>();
let attempts = 0;
let sends = 0;
const store: ContactStore = {
  async rate(key) {
    if (key.startsWith('requests:')) {
      attempts++;
      if (scenario === 'rate-limit' || (scenario === 'retry' && attempts === 2)) return false;
    }
    return true;
  },
  async reserve(id, fingerprint, now) {
    const previous = records.get(id);
    if (previous) return { record: previous, created: false };
    const record = { fingerprint, capturedAt: now, accepted: false };
    records.set(id, record);
    return { record, created: true };
  },
  async accept(id) {
    records.get(id)!.accepted = true;
  },
};
const app = createApp({
  config,
  publicDir: path.resolve('dist/public'),
  contactDependencies: {
    store,
    async transport() {
      sends++;
      if (scenario === 'failure') return 'rejected';
      if (scenario === 'retry' && sends === 1) return 'unknown';
      return 'accepted';
    },
    log(status, requestId) {
      console.info(JSON.stringify({ harness: true, scenario, status, requestId }));
    },
  },
});
const server = app.listen(port, '127.0.0.1', () =>
  console.info(
    `Local form review (${scenario}): http://localhost:${port}/get-started#request-walkthrough — all delivery is simulated.`,
  ),
);
for (const signal of ['SIGINT', 'SIGTERM'] as const) process.once(signal, () => server.close());
