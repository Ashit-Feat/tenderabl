import assert from 'node:assert/strict';
import { test } from 'node:test';
import { once } from 'node:events';
import { randomUUID } from 'node:crypto';
import { createApp } from '../server/app';
import { readRuntimeConfig } from '../server/config';
import {
  createResendTransport,
  type ContactDependencies,
  type Mail,
  type DeliveryResult,
} from '../server/contact';
import { contactRules, validateContact } from '../shared/contact';
import type { ContactStore, RetryRecord } from '../server/contact-store';

class FakeStore implements ContactStore {
  records = new Map<string, RetryRecord>();
  counters = new Map<string, number>();
  unhealthy = false;
  async rate(key: string, limit: number) {
    if (this.unhealthy) throw new Error('store failure');
    const count = (this.counters.get(key) || 0) + 1;
    this.counters.set(key, count);
    return count <= limit;
  }
  async reserve(id: string, fingerprint: string, now: number) {
    if (this.unhealthy) throw new Error('store failure');
    const existing = this.records.get(id);
    if (existing) return { record: existing, created: false };
    const record = { fingerprint, capturedAt: now, accepted: false };
    this.records.set(id, record);
    return { record, created: true };
  }
  async accept(id: string) {
    this.records.get(id)!.accepted = true;
  }
}
const config = readRuntimeConfig({
  CONTACT_ENABLED: 'true',
  CONTACT_ALLOWED_ORIGIN: 'http://localhost:3100',
  CONTACT_FROM_EMAIL: 'sender@example.com',
  CONTACT_TO_EMAIL: 'sales@example.com',
  CONTACT_TEST_TO_EMAIL: 'test-inbox@example.com',
  RESEND_API_KEY: 'unit-test-key',
});
const valid = () => ({
  name: 'Synthetic Test',
  email: 'synthetic@example.com',
  organisation: 'Example Organisation',
  role: 'Procurement',
  interests: ['Bid Evaluation'],
  message: 'Synthetic test only.',
  website: '',
  requestId: randomUUID(),
  startedAt: Date.now(),
  page: '/platform',
});
async function withApi(
  deps: ContactDependencies,
  callback: (
    post: (body: unknown, headers?: Record<string, string>, raw?: boolean) => Promise<Response>,
  ) => Promise<void>,
) {
  const server = createApp({ config, publicDir: 'unused', contactDependencies: deps }).listen(
    0,
    '127.0.0.1',
  );
  await once(server, 'listening');
  const address = server.address();
  assert(address && typeof address === 'object');
  try {
    await callback((body, headers = {}, raw = false) =>
      fetch(`http://127.0.0.1:${address.port}/api/contact`, {
        method: 'POST',
        headers: { Origin: config.delivery.origin, 'Content-Type': 'application/json', ...headers },
        body: raw ? String(body) : JSON.stringify(body),
      }),
    );
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

test('shared validation accepts only three required fields, preserves legitimate email domains and rejects invalid types/lengths/headers', () => {
  assert(validateContact({ name: 'Person', email: 'person@gmail.com', organisation: 'Team' }).data);
  for (const patch of [
    { name: '' },
    { email: 'bad' },
    { email: 'test@example.com\r\nBcc:x@example.com' },
    { organisation: 'x'.repeat(181) },
    { message: 'x'.repeat(2001) },
    { role: 'Invented' },
    { interests: ['Invented'] },
    { interests: ['Bid Evaluation', 'Bid Evaluation'] },
    { name: ['Wrong type'] },
  ])
    assert.equal(validateContact({ ...valid(), ...patch }).data, undefined);
});
test('accepted delivery goes to explicit test destination exactly once; retry returns acceptance and stored records contain no visitor fields', async () => {
  const store = new FakeStore();
  const mails: Mail[] = [];
  const events: unknown[] = [];
  await withApi(
    {
      store,
      transport: async (mail) => {
        mails.push(mail);
        return 'accepted';
      },
      log: (status, requestId) => events.push({ status, requestId }),
    },
    async (post) => {
      const request = valid();
      for (let index = 0; index < 2; index++) {
        const response = await post(request);
        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), {
          status: 'accepted',
          requestId: request.requestId,
          testMode: true,
        });
      }
      assert.equal(mails.length, 1);
      assert.deepEqual(mails[0].to, ['test-inbox@example.com']);
      assert.equal(mails[0].reply_to, request.email);
      assert.match(mails[0].text, /Page context: \/platform/);
      assert.match(mails[0].text, /Captured at:/);
      assert.match(mails[0].subject, /SYNTHETIC PREVIEW TEST/);
      assert(!JSON.stringify([...store.records]).includes(request.email));
      assert(!JSON.stringify([...store.counters]).includes(request.email));
      assert(!JSON.stringify(events).includes(request.email));
      const changed = await post({ ...request, message: 'Different content' });
      assert.equal(changed.status, 409);
      assert.equal(mails.length, 1);
    },
  );
});
test('uncertain delivery retries the exact provider payload and request key; only confirmed provider acceptance is success', async () => {
  const seen: { mail: Mail; id: string }[] = [];
  let outcome: DeliveryResult = 'unknown';
  await withApi(
    {
      store: new FakeStore(),
      transport: async (mail, id) => {
        seen.push({ mail, id });
        return outcome;
      },
      log: () => {},
    },
    async (post) => {
      const request = valid();
      const first = await post(request);
      assert.equal(first.status, 502);
      assert.equal(((await first.json()) as { status: string }).status, 'unknown');
      outcome = 'accepted';
      const second = await post(request);
      assert.equal(second.status, 200);
      assert.deepEqual(seen[0], seen[1]);
    },
  );
});
test('provider rejection, unhealthy shared protection and expired retries never return false success', async () => {
  const store = new FakeStore();
  let calls = 0;
  await withApi(
    {
      store,
      transport: async () => {
        calls++;
        return 'rejected';
      },
      log: () => {},
    },
    async (post) => {
      const rejected = await post(valid());
      assert.equal(rejected.status, 502);
      assert.equal(((await rejected.json()) as { status: string }).status, 'rejected');
      store.unhealthy = true;
      assert.equal((await post(valid())).status, 503);
      assert.equal(calls, 1);
      const expired = await post({
        ...valid(),
        startedAt: Date.now() - contactRules.retryWindowMs - 1000,
      });
      assert.equal(expired.status, 409);
      assert.equal(calls, 1);
    },
  );
});
test('server enforces origin, JSON type/size, honeypot, field validation and page allowlist before any provider call', async () => {
  let calls = 0;
  await withApi(
    {
      store: new FakeStore(),
      transport: async () => {
        calls++;
        return 'accepted';
      },
      log: () => {},
    },
    async (post) => {
      assert.equal((await post(valid(), { Origin: 'https://evil.example' })).status, 403);
      assert.equal((await post(valid(), { Origin: '' })).status, 403);
      assert.equal((await post(valid(), { 'Sec-Fetch-Site': 'cross-site' })).status, 403);
      assert.equal((await post(valid(), { 'Content-Type': 'text/plain' })).status, 415);
      assert.equal((await post('{invalid', {}, true)).status, 400);
      assert.equal((await post({ ...valid(), message: 'x'.repeat(15000) })).status, 413);
      assert.equal((await post({ ...valid(), website: 'spam' })).status, 400);
      assert.equal((await post({ ...valid(), name: '' })).status, 422);
      assert.equal(
        (await post({ ...valid(), page: '/get-started?email=private@example.com' })).status,
        422,
      );
      assert.equal((await post({ ...valid(), requestId: 'wrong' })).status, 400);
      assert.equal(calls, 0);
    },
  );
});
test('distributed limit applies to repeated unaccepted requests, including retries of limited attempts', async () => {
  let calls = 0;
  await withApi(
    {
      store: new FakeStore(),
      transport: async () => {
        calls++;
        return 'rejected';
      },
      log: () => {},
    },
    async (post) => {
      for (let index = 0; index < contactRules.submissionsPerEmail; index++)
        assert.equal((await post(valid())).status, 502);
      const request = valid();
      for (let index = 0; index < 2; index++) {
        const response = await post(request);
        assert.equal(response.status, 429);
        assert.equal(response.headers.get('retry-after'), String(contactRules.rateWindowSeconds));
      }
      assert.equal(calls, contactRules.submissionsPerEmail);
    },
  );
});
test('Resend adapter uses a stable idempotency key and recognises acceptance, transient errors and malformed success', async () => {
  const mail: Mail = {
    from: 'sender@example.com',
    to: ['test@example.com'],
    reply_to: 'person@example.com',
    subject: 'Test',
    text: 'Synthetic only',
  };
  const cases: [number, object, DeliveryResult][] = [
    [200, { id: 'email-id' }, 'accepted'],
    [200, {}, 'unknown'],
    [403, { name: 'validation_error' }, 'rejected'],
    [409, { name: 'concurrent_idempotent_requests' }, 'unknown'],
    [429, { name: 'rate_limit_exceeded' }, 'unknown'],
    [500, {}, 'unknown'],
  ];
  for (const [status, body, expected] of cases) {
    const transport = createResendTransport('not-a-real-key', (async (url, options) => {
      assert.equal(url, 'https://api.resend.com/emails');
      const headers = options?.headers as Record<string, string>;
      assert.equal(headers['Idempotency-Key'], 'tenderabl-enquiry/test-reference');
      assert.equal(headers.Authorization, 'Bearer not-a-real-key');
      assert.equal(options?.body, JSON.stringify(mail));
      return new Response(JSON.stringify(body), { status });
    }) as typeof fetch);
    assert.equal(await transport(mail, 'test-reference'), expected);
  }
  assert.equal(
    await createResendTransport('fake', (async () => {
      throw new Error('timeout');
    }) as typeof fetch)(mail, 'reference'),
    'unknown',
  );
});
