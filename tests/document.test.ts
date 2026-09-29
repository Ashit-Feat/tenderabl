import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderDocument } from '../server/document';
import { INDEX_ROBOTS, NOINDEX_ROBOTS } from '../shared/seo';
const template = `<html><head><title>Title</title>
<meta
  name="robots"
  content="noindex, nofollow"
/>
<meta
  name="description"
  content="Description"
/>
<!--page-head--></head><body><!--app-html--></body></html>`;
const meta = { title: 'Tenderabl & evidence', description: 'A "review" <example>.' };
test('preview rendering escapes metadata and omits public canonical/indexing claims', () => {
  const html = renderDocument(template, '<main><h1>Preview</h1></main>', meta, {
    route: '/platform',
  });
  assert(html.includes('name="site-mode" content="preview"'));
  assert(html.includes(`name="robots" content="${NOINDEX_ROBOTS}"`));
  assert(html.includes('Tenderabl &amp; evidence'));
  assert(html.includes('A &quot;review&quot; &lt;example&gt;.'));
  assert(!html.includes('rel="canonical"'));
  assert(!html.includes('property="og:image"'));
});
test('approved production rendering provides exact canonical/social metadata and excludes 404 indexing', () => {
  const html = renderDocument(template, '<main><h1>Platform</h1></main>', meta, {
    route: '/platform',
    production: true,
  });
  assert(html.includes('name="site-mode" content="production"'));
  assert(html.includes(`name="robots" content="${INDEX_ROBOTS}"`));
  assert(html.includes('rel="canonical" href="https://tenderabl.com/platform"'));
  assert(html.includes('https://tenderabl.com/brand/social-card.png'));
  assert(html.includes('property="og:locale" content="en_IN"'));
  assert(html.includes('name="twitter:image:alt"'));
  assert(!html.includes('data-site-structured-data'));
  const home = renderDocument(template, '<main><h1>Home</h1></main>', meta, {
    route: '/',
    production: true,
  });
  const structuredData = home.match(
    /<script type="application\/ld\+json" data-site-structured-data>([^<]+)<\/script>/,
  );
  assert(structuredData);
  assert.equal(JSON.parse(structuredData[1])['@context'], 'https://schema.org');
  const missing = renderDocument(template, '<main><h1>Not found</h1></main>', meta, {
    route: '/404',
    production: true,
  });
  assert(missing.includes(`name="robots" content="${NOINDEX_ROBOTS}"`));
  assert(!missing.includes('rel="canonical"'));
  assert(!missing.includes('data-site-structured-data'));
});
