import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { once } from 'node:events';
import { pageMeta } from '../client/src/content/site';
import { escapeHtml } from '../server/document';
import { createApp } from '../server/app';
import { readRuntimeConfig } from '../server/config';
import {
  absoluteSiteUrl,
  INDEX_ROBOTS,
  NOINDEX_ROBOTS,
  robotsText,
  siteIdentityStructuredData,
  SOCIAL_IMAGE_ALT,
} from '../shared/seo';

const output = path.resolve('dist/public');
const build = JSON.parse(await readFile(path.resolve('dist/release.json'), 'utf8')) as {
  mode: string;
};
const production = build.mode === 'production';
const documents = new Map<string, string>();
const titles = new Set<string>();
const descriptions = new Set<string>();
for (const [route, meta] of Object.entries(pageMeta)) {
  const html = await readFile(
    path.join(output, route === '/' ? 'index.html' : `${route.slice(1)}.html`),
    'utf8',
  );
  documents.set(route, html);
  assert(!titles.has(meta.title), `${route}: unique page title`);
  assert(!descriptions.has(meta.description), `${route}: unique page description`);
  titles.add(meta.title);
  descriptions.add(meta.description);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${route}: one H1`);
  assert(html.includes('<main'), `${route}: semantic main`);
  assert(html.includes('<html lang="en-IN">'), `${route}: document language`);
  assert(html.includes('<meta charset="UTF-8"'), `${route}: character encoding`);
  assert(
    html.includes('name="viewport" content="width=device-width, initial-scale=1.0"'),
    `${route}: responsive viewport`,
  );
  assert.equal((html.match(/<title>/g) || []).length, 1, `${route}: one title`);
  assert(html.includes(`<title>${escapeHtml(meta.title)}</title>`), `${route}: page title`);
  assert(
    html.includes(`name="description" content="${escapeHtml(meta.description)}"`),
    `${route}: page description`,
  );
  assert(
    html.includes(
      `name="robots" content="${production && route !== '/404' ? INDEX_ROBOTS : NOINDEX_ROBOTS}"`,
    ),
    `${route}: robots metadata`,
  );
  assert(
    !html.includes('<!--app-html-->') && !html.includes('<!--page-head-->'),
    `${route}: complete prerender`,
  );
  assert.equal(
    (html.match(/rel="canonical"/g) || []).length,
    route !== '/404' ? 1 : 0,
    `${route}: one canonical except not-found`,
  );
  assert.equal(
    html.includes('property="og:url"'),
    route !== '/404',
    `${route}: correct Open Graph URL mode`,
  );
  if (route !== '/404') {
    assert(
      html.includes(`rel="canonical" href="${escapeHtml(meta.url)}"`),
      `${route}: production canonical`,
    );
    const expectedImageType = meta.ogImage.toLowerCase().split(/[?#]/)[0].endsWith('.png')
      ? 'image/png'
      : 'image/jpeg';
    assert(
      html.includes(`property="og:image:type" content="${expectedImageType}"`),
      `${route}: image type`,
    );
    assert(
      html.includes(`name="twitter:image:alt" content="${escapeHtml(SOCIAL_IMAGE_ALT)}"`),
      `${route}: social image alternative`,
    );
  }
  const structuredData = [
    ...html.matchAll(
      /<script type="application\/ld\+json" data-site-structured-data>([^<]+)<\/script>/g,
    ),
  ];
  assert.equal(
    structuredData.length,
    production && route === '/' ? 1 : 0,
    `${route}: homepage-only production structured data`,
  );
  if (structuredData[0])
    assert.deepEqual(JSON.parse(structuredData[0][1]), siteIdentityStructuredData());
  for (const tag of html.matchAll(/<img\b[^>]*>/g)) {
    assert(/\salt="[^"]*"/.test(tag[0]), `${route}: image alternative present`);
    assert(/\swidth="[1-9]\d*"/.test(tag[0]), `${route}: image width present`);
    assert(/\sheight="[1-9]\d*"/.test(tag[0]), `${route}: image height present`);
  }
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${route}: unique IDs`);
}
assert.deepEqual(
  [...documents.keys()].sort(),
  [
    '/',
    '/platform',
    '/workspaces',
    '/ai-and-control',
    '/public-sector',
    '/integrations',
    '/404',
    '/get-started',
    '/privacy',
    '/terms',
  ].sort(),
  'complete website routes',
);
let links = 0;
for (const [route, html] of documents) {
  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const destination = new URL(href, `https://tenderabl.com${route}`);
    const target = destination.pathname;
    assert(documents.has(target), `${route}: implemented destination ${href}`);
    if (destination.hash)
      assert(
        documents.get(target)!.includes(`id="${decodeURIComponent(destination.hash.slice(1))}"`),
        `${route}: working anchor ${href}`,
      );
    links++;
  }
}

async function inspectPublicFiles(dir: string) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    assert(!entry.name.startsWith('.'), `no hidden public file: ${entry.name}`);
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await inspectPublicFiles(file);
    else {
      assert(
        entry.name === 'web.config' ||
          /\.(?:html|css|js|svg|png|jpe?g|webp|avif|ico|woff2?|txt|xml)$/.test(entry.name),
        `no source/config output: ${entry.name}`,
      );
      if (/\.(?:html|js|css|txt|svg)$/.test(entry.name)) {
        const body = await readFile(file, 'utf8');
        assert(
          !/RESEND_API_KEY|CONTACT_FROM_EMAIL|CONTACT_TEST_TO_EMAIL|CONTACT_RATE_LIMIT_STORE_URL|website_brief_v1\.2|private-test-key|BPCL-|IMP-\d|releaseReview|brandAndPublicationRightsConfirmed/.test(
            body,
          ),
          `no server settings/internal source: ${entry.name}`,
        );
      }
    }
  }
}
await inspectPublicFiles(output);
assert.equal(await readFile(path.join(output, 'robots.txt'), 'utf8'), robotsText(production));
assert.equal(
  (await readdir(output)).includes('sitemap.xml'),
  production,
  'sitemap only in production',
);
if (production) {
  const sitemap = await readFile(path.join(output, 'sitemap.xml'), 'utf8');
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expectedUrls = [...documents.keys()]
    .filter((route) => route !== '/404')
    .map((route) => absoluteSiteUrl(route));
  assert.deepEqual(sitemapUrls, expectedUrls, 'sitemap has every canonical indexable route once');
  assert(!sitemap.includes('<lastmod>'), 'sitemap does not fabricate modification dates');
}

const baseRuntimeConfig = readRuntimeConfig({
  CONTACT_ENABLED: 'true',
  RESEND_API_KEY: 'private-test-key',
  CONTACT_TO_EMAIL: 'test@example.com',
});
const app = createApp({
  config: { ...baseRuntimeConfig, mode: production ? 'production' : 'preview' },
  publicDir: output,
});
const server = app.listen(0, '127.0.0.1');
await once(server, 'listening');
try {
  const address = server.address();
  assert(address && typeof address === 'object');
  const origin = `http://127.0.0.1:${address.port}`;
  for (const route of documents.keys()) {
    const response = await fetch(`${origin}${route}`);
    assert.equal(response.status, route === '/404' ? 404 : 200, `${route}: HTTP status`);
    assert.equal(
      response.headers.get('x-robots-tag'),
      production && route !== '/404' ? null : NOINDEX_ROBOTS,
      `${route}: HTTP indexing directive`,
    );
  }
  const missing = await fetch(`${origin}/not-a-page`);
  assert.equal(missing.status, 404);
  assert.equal(missing.headers.get('x-robots-tag'), NOINDEX_ROBOTS);
  for (const route of ['/health', '/api/contact-config']) {
    const response = await fetch(`${origin}${route}`);
    assert.equal(response.status, 200, route);
    assert.equal(response.headers.get('x-robots-tag'), NOINDEX_ROBOTS, route);
  }
  for (const route of [
    '/.env',
    '/website_brief_v1.2.md',
    '/docs/website_brief_v1.2.md',
    '/docs/plan.md',
    '/docs/event/mockup.html',
    '/server/config.ts',
    '/src/App.tsx',
    '/@fs/C:/Work/tenderabl-website/.env',
  ])
    assert.equal((await fetch(`${origin}${route}`)).status, 404, `${route}: not served`);
  const contact = await fetch(`${origin}/api/contact`, { method: 'POST' });
  assert.equal(contact.status, 415);
  assert.equal(contact.headers.get('x-robots-tag'), NOINDEX_ROBOTS);
  for (const html of documents.values()) {
    for (const match of html.matchAll(
      /(?:src|href)="(\/(?:assets|brand)\/[^"?#]+)(?:[?#][^"]*)?"/g,
    ))
      assert.equal((await fetch(`${origin}${match[1]}`)).status, 200, `asset exists: ${match[1]}`);
  }
  const scriptPath = documents.get('/')!.match(/src="(\/assets\/[^"?]+\.js)"/)?.[1];
  assert(scriptPath, 'built JavaScript asset path');
  const compressed = await fetch(`${origin}${scriptPath}`, {
    headers: { 'Accept-Encoding': 'gzip' },
  });
  assert.equal(compressed.headers.get('content-encoding'), 'gzip', 'compressible assets use gzip');
  assert.match(compressed.headers.get('vary') || '', /Accept-Encoding/i);
} finally {
  await new Promise<void>((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
}
console.log(
  `Verified ${documents.size} prerendered pages, ${links} links/anchors, SEO metadata, crawl controls, structured data, sitemap policy, compressed assets, true 404s, source exclusion and disabled enquiries.`,
);
