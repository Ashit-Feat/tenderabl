import { readFile, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadLocalEnvironment, assertRelease, siteMode } from '../server/config';
import { renderDocument, escapeHtml, type PageMetadata } from '../server/document';
import { releaseReview } from '../shared/release';
import { robotsText, sitemapXml } from '../shared/seo';

loadLocalEnvironment(process.cwd());
assertRelease();
const config = { mode: siteMode() };
const output = path.resolve('dist/public');
const { render, pageMeta } = (await import(
  pathToFileURL(path.resolve('dist/render/entry-server.js')).href
)) as {
  render: (url: string) => string;
  pageMeta: Record<string, PageMetadata>;
};
const template = await readFile(path.join(output, 'index.html'), 'utf8');
const rendered: string[] = [];
for (const [route, meta] of Object.entries(pageMeta)) {
  if (!/^\/(?:[a-z0-9-]+)?$/.test(route)) throw new Error('Unexpected prerender route.');
  const html = renderDocument(template, render(route), meta, {
    route,
    production: config.mode === 'production',
  });
  rendered.push(html);
  await writeFile(path.join(output, route === '/' ? 'index.html' : `${route.slice(1)}.html`), html);
}
if (config.mode === 'production') {
  for (const [group, review] of Object.entries(releaseReview)) {
    if (
      review.status === 'Approved with qualification' &&
      !rendered.some((html) => html.includes(escapeHtml(review.qualification)))
    ) {
      throw new Error(`Required public qualification missing for ${group}.`);
    }
  }
  await writeFile(path.join(output, 'robots.txt'), robotsText(true));
  const routes = Object.keys(pageMeta).filter((route) => route !== '/404');
  await writeFile(path.join(output, 'sitemap.xml'), sitemapXml(routes));
} else {
  await writeFile(path.join(output, 'robots.txt'), robotsText(false));
  await rm(path.join(output, 'sitemap.xml'), { force: true });
}
await writeFile(path.resolve('dist/release.json'), JSON.stringify({ mode: config.mode }));
console.log(`Prerendered ${Object.keys(pageMeta).length} ${config.mode} pages.`);
