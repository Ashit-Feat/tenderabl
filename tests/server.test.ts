import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import type { Server } from 'node:http';
import { createApp } from '../server/app';
import { readRuntimeConfig } from '../server/config';
import { NOINDEX_ROBOTS } from '../shared/seo';

async function withServer(
  development: boolean,
  run: (origin: string) => Promise<void>,
  mode: 'preview' | 'production' = 'preview',
) {
  const dir = await mkdtemp(path.join(tmpdir(), 'tenderabl-server-'));
  let server: Server | undefined;
  try {
    for (const [file, value] of Object.entries({
      'index.html': '<main>Homepage</main>',
      'get-started.html': '<main>Walkthrough preview</main>',
      '404.html': '<main>Page not found</main>',
      'large.txt': 'Compressible response. '.repeat(512),
      '.env': 'NEVER_PUBLIC=secret',
      'website_brief_v1.2.md': 'INTERNAL_BRIEF',
    }))
      await writeFile(path.join(dir, file), value);
    const previewConfig = readRuntimeConfig({
      CONTACT_ENABLED: 'true',
      RESEND_API_KEY: 'private-test-key',
      CONTACT_TO_EMAIL: 'sales@example.com',
      PRIVACY_CONTACT_EMAIL: 'privacy@example.com',
    });
    const app = createApp({
      config: {
        ...previewConfig,
        mode,
      },
      publicDir: dir,
      development,
      developmentMiddleware: (_req, res) => {
        res.status(200).send('dev middleware reached');
      },
      developmentPage: (_req, res) => {
        res.status(404).send('not found');
      },
    });
    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const address = server.address();
    assert(address && typeof address === 'object');
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    if (server)
      await new Promise<void>((resolve, reject) =>
        server!.close((error) => (error ? reject(error) : resolve())),
      );
    await rm(dir, { recursive: true, force: true });
  }
}

test('contact API publishes only the safe email allowlist and rejects submissions even with credentials', async () => {
  await withServer(false, async (origin) => {
    const config = await fetch(`${origin}/api/contact-config`);
    assert.equal(config.status, 200);
    assert.equal(config.headers.get('cache-control'), 'no-store');
    assert.equal(config.headers.get('x-robots-tag'), NOINDEX_ROBOTS);
    assert.deepEqual(await config.json(), {
      enabled: false,
      testMode: false,
      contactEmail: 'sales@example.com',
      privacyEmail: 'privacy@example.com',
    });
    const response = await fetch(`${origin}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Synthetic Test',
        email: 'test@example.com',
        organisation: 'Example',
      }),
    });
    assert.equal(response.status, 503);
    const body = (await response.json()) as { enabled: boolean; error: string };
    assert.equal(body.enabled, false);
    assert.match(body.error, /not enabled in this preview/);
    const unknown = await fetch(`${origin}/api/not-an-endpoint`);
    assert.equal(unknown.status, 404);
  });
});

test('static preview has true 404s, safe headers and canonical path redirects', async () => {
  await withServer(false, async (origin) => {
    for (const route of ['/', '/get-started']) {
      const response = await fetch(`${origin}${route}`);
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('x-robots-tag'), NOINDEX_ROBOTS);
      assert.match(response.headers.get('content-security-policy') || '', /frame-ancestors 'none'/);
    }
    for (const route of ['/missing', '/404', '/404.html']) {
      const response = await fetch(`${origin}${route}`);
      assert.equal(response.status, 404);
      assert.match(await response.text(), /Page not found/);
    }
    const response = await fetch(`${origin}/get-started.html?source=event`, { redirect: 'manual' });
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('location'), '/get-started?source=event');

    const compressed = await fetch(`${origin}/large.txt`, {
      headers: { 'Accept-Encoding': 'gzip' },
    });
    assert.equal(compressed.status, 200);
    assert.equal(compressed.headers.get('content-encoding'), 'gzip');
    assert.match(compressed.headers.get('vary') || '', /Accept-Encoding/i);
  });
});

test('production leaves public pages indexable and marks non-page responses noindex', async () => {
  await withServer(
    false,
    async (origin) => {
      const homepage = await fetch(origin);
      assert.equal(homepage.status, 200);
      assert.equal(homepage.headers.get('x-robots-tag'), null);
      for (const route of ['/health', '/api/contact-config', '/missing', '/404']) {
        const response = await fetch(`${origin}${route}`);
        assert.equal(response.headers.get('x-robots-tag'), NOINDEX_ROBOTS, route);
      }
    },
    'production',
  );
});

for (const development of [false, true]) {
  test(`${development ? 'development' : 'static'} server blocks internal files, including encoded Vite filesystem requests`, async () => {
    await withServer(development, async (origin) => {
      for (const route of [
        '/.env',
        '/.env.example',
        '/website_brief_v1.2.md',
        '/plan.md',
        '/docs/website_brief_v1.2.md',
        '/docs/plan.md',
        '/server/config.ts',
        '/scripts/prerender.ts',
        '/tests/runtime.test.ts',
        '/event/mockup.html',
        '/docs/event/mockup.html',
        '/@fs/C:/Work/tenderabl-website/.env',
        '/@fs/C:/Work/tenderabl-website/%2eenv',
        '/@fs/C:/Work/tenderabl-website/%252eenv',
        '/@fs/C:/Work/tenderabl-website/server/config.ts',
        '/@fs/C:/Work/tenderabl-website/website_brief_v1.2.md?raw',
        '/@fs/C:/Work/tenderabl-website/docs/website_brief_v1.2.md?raw',
      ]) {
        const response = await fetch(`${origin}${route}`);
        assert.equal(response.status, 404, route);
        assert(
          !/NEVER_PUBLIC|INTERNAL_BRIEF|dev middleware reached/.test(await response.text()),
          route,
        );
      }
    });
  });
}
