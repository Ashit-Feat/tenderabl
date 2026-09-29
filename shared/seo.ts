
import { siteConfig } from './site-config';
import { pageMeta } from '../client/src/content/site';

export const SITE_LANGUAGE = 'en-IN';
export const OPEN_GRAPH_LOCALE = 'en_IN';

export const INDEX_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export const NOINDEX_ROBOTS = 'noindex, nofollow';

export const SOCIAL_IMAGE_PATH = '/brand/social-card.png';

export const SOCIAL_IMAGE_ALT =
  'Tenderabl. Move complex tenders forward. AI-powered tender management for procurement teams.';

export function absoluteSiteUrl(pathname = '/') {
  return new URL(pathname, siteConfig.canonicalOrigin).href;
}

// Get SEO metadata for each page.
export function getPageSeo(route: string) {
  const pathname = route.split(/[?#]/)[0].replace(/\/+$/, '') || '/';

  const page = pageMeta[pathname];

  if (!page) {
    return {
      ...pageMeta['/'],
      title: 'Page Not Found — Tenderabl',
      description: 'The requested page could not be found.',
      url: '',
      ogImage: '',
    };
  }

  return {
    title: page.title,
    description: page.description,
    url: page.url,
    ogImage: page.ogImage || absoluteSiteUrl(SOCIAL_IMAGE_PATH),
  };
}

export function robotsText(production: boolean) {
  return production
    ? `User-agent: *\nAllow: /\nSitemap: ${absoluteSiteUrl('/sitemap.xml')}\n`
    : 'User-agent: LinkedInBot\nAllow: /\n\nUser-agent: *\nDisallow: /\n';
}

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function sitemapXml(routes: readonly string[]) {
  if (new Set(routes).size !== routes.length) {
    throw new Error('Duplicate sitemap route.');
  }

  const urls = routes.map((route) => {
    if (!/^\/(?:[a-z0-9-]+)?$/.test(route) || route === '/404') {
      throw new Error(`Invalid sitemap route: ${route}`);
    }

    return `  <url>\n    <loc>${escapeXml(
      absoluteSiteUrl(route),
    )}</loc>\n  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export function siteIdentityStructuredData() {
  const organisationId = `${absoluteSiteUrl('/')}#organization`;
  const websiteId = `${absoluteSiteUrl('/')}#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organisationId,
        name: siteConfig.company.displayName,
        url: absoluteSiteUrl('/'),
        brand: {
          '@type': 'Brand',
          '@id': `${absoluteSiteUrl('/')}#brand`,
          name: siteConfig.name,
          logo: {
            '@type': 'ImageObject',
            url: absoluteSiteUrl('/brand/tenderabl-symbol.svg'),
            width: 298,
            height: 293,
          },
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: absoluteSiteUrl('/'),
        name: siteConfig.name,
        inLanguage: SITE_LANGUAGE,
        publisher: { '@id': organisationId },
      },
    ],
  } as const;
}

export function siteIdentityStructuredDataJson() {
  return JSON.stringify(siteIdentityStructuredData())
    .replaceAll('&', '\\u0026')
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e');
}