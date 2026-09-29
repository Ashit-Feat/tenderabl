import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  INDEX_ROBOTS,
  robotsText,
  siteIdentityStructuredData,
  siteIdentityStructuredDataJson,
  sitemapXml,
} from '../shared/seo';

test('SEO directives keep preview pages crawlable for noindex and enable rich production previews', () => {
  assert.equal(robotsText(false), 'User-agent: LinkedInBot\nAllow: /\n\nUser-agent: *\nDisallow: /\n');
  assert.equal(
    robotsText(true),
    'User-agent: *\nAllow: /\nSitemap: https://tenderabl.com/sitemap.xml\n',
  );
  assert.match(INDEX_ROBOTS, /max-image-preview:large/);
  assert.match(INDEX_ROBOTS, /max-snippet:-1/);
});

test('sitemap contains only unique canonical page URLs and no speculative last-modified dates', () => {
  const xml = sitemapXml(['/', '/platform', '/privacy']);
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.deepEqual(
    [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]),
    ['https://tenderabl.com/', 'https://tenderabl.com/platform', 'https://tenderabl.com/privacy'],
  );
  assert(!xml.includes('<lastmod>'));
  assert.throws(() => sitemapXml(['/platform', '/platform']), /Duplicate sitemap route/);
  assert.throws(() => sitemapXml(['/404']), /Invalid sitemap route/);
  assert.throws(() => sitemapXml(['/platform?source=test']), /Invalid sitemap route/);
});

test('site identity structured data is safe, parseable and ties Tenderabl to Tenderabl', () => {
  const data = siteIdentityStructuredData();
  const json = siteIdentityStructuredDataJson();
  assert.deepEqual(JSON.parse(json), data);
  assert(!json.includes('<'));
  assert.equal(data['@context'], 'https://schema.org');
  const organisation = data['@graph'].find((entry) => entry['@type'] === 'Organization');
  const website = data['@graph'].find((entry) => entry['@type'] === 'WebSite');
  assert.equal(organisation?.name, 'Tenderabl');
  assert.equal(organisation?.brand.name, 'Tenderabl');
  assert.equal(website?.name, 'Tenderabl');
  assert.equal(website?.url, 'https://tenderabl.com/');
});
