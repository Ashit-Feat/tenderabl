import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { assertRelease, loadLocalEnvironment, readRuntimeConfig } from '../server/config';

const enabledPreview = {
  SITE_MODE: 'preview',
  CONTACT_ENABLED: 'true',
  CONTACT_ALLOWED_ORIGIN: 'http://localhost:3100',
  CONTACT_FROM_EMAIL: 'sender@example.com',
  CONTACT_TO_EMAIL: 'sales@example.com',
  CONTACT_TEST_TO_EMAIL: 'tests@example.com',
  RESEND_API_KEY: 'fake-test-key',
};
test('preview delivery is off unless all explicit synthetic test settings exist', () => {
  const basic = readRuntimeConfig({
    CONTACT_ENABLED: 'true',
    RESEND_API_KEY: 'fake',
    CONTACT_TO_EMAIL: 'sales@example.com',
  });
  assert.equal(basic.publicContact.enabled, false);
  assert.equal(basic.host, '127.0.0.1');
  const enabled = readRuntimeConfig(enabledPreview);
  assert.equal(enabled.publicContact.enabled, true);
  assert.equal(enabled.publicContact.testMode, true);
  assert.equal(enabled.delivery.to, 'tests@example.com');
  for (const key of [
    'CONTACT_FROM_EMAIL',
    'CONTACT_TEST_TO_EMAIL',
    'CONTACT_ALLOWED_ORIGIN',
    'RESEND_API_KEY',
  ]) {
    assert.equal(
      readRuntimeConfig({ ...enabledPreview, [key]: '' }).publicContact.enabled,
      false,
      key,
    );
  }
  assert(!JSON.stringify(enabled.publicContact).includes('fake-test-key'));
  assert(!JSON.stringify(enabled.publicContact).includes('tests@example.com'));
});
test('invalid public emails and origins are omitted or disable delivery', () => {
  for (const email of [
    'hello@example.com\r\nBcc:other@example.com',
    '<b>hello</b>@example.com',
    'hello@example',
    'mailto:hello@example.com',
    'https://example.com',
  ]) {
    assert.equal(readRuntimeConfig({ CONTACT_TO_EMAIL: email }).publicContact.contactEmail, '');
  }
  for (const origin of [
    '*',
    'https://example.com/path',
    'https://user:pass@example.com',
    'http://public.example.com',
    'https://example.com?key=secret',
  ]) {
    assert.equal(
      readRuntimeConfig({ ...enabledPreview, CONTACT_ALLOWED_ORIGIN: origin }).publicContact
        .enabled,
      false,
    );
  }
});
test('production cannot publish pending claim, legal and operational reviews', () => {
  assert.throws(() => assertRelease({ SITE_MODE: 'production' }), /Production publication blocked/);
  assert.throws(() => readRuntimeConfig({ SITE_MODE: ' PRODUCTION ' }), /capability review/);
  for (const mode of [undefined, 'preview', 'typo'])
    assert.equal(readRuntimeConfig({ SITE_MODE: mode }).mode, 'preview');
});
test('runtime handles ports, bind addresses and explicit trusted proxy hops', () => {
  const config = readRuntimeConfig({ PORT: '3100', HOST: '0.0.0.0', TRUST_PROXY_HOPS: '1' });
  assert.equal(config.port, 3100);
  assert.equal(config.host, '0.0.0.0');
  assert.equal(config.proxyHops, 1);
  assert.equal(readRuntimeConfig({ RAILWAY_ENVIRONMENT: 'preview' }).host, '0.0.0.0');
  for (const port of ['0', '-1', '65536', '1.5', 'abc'])
    assert.throws(() => readRuntimeConfig({ PORT: port }), /PORT/);
  for (const hops of ['-1', '11', '1.5', 'true'])
    assert.throws(() => readRuntimeConfig({ TRUST_PROXY_HOPS: hops }), /TRUST_PROXY/);
});
test('local environment loader preserves deployment values', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'tenderabl-env-'));
  const key = 'TENDERABL_TEST_PRECEDENCE',
    original = process.env[key];
  try {
    await writeFile(path.join(dir, '.env'), `${key}=from-local-file\n`);
    process.env[key] = 'from-deployment';
    loadLocalEnvironment(dir);
    assert.equal(process.env[key], 'from-deployment');
  } finally {
    if (original === undefined) delete process.env[key];
    else process.env[key] = original;
    await rm(dir, { recursive: true, force: true });
  }
});
