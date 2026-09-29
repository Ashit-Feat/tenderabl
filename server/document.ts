
import { siteConfig } from '../shared/site-config';

import {
  getPageSeo,
  INDEX_ROBOTS,
  NOINDEX_ROBOTS,
  OPEN_GRAPH_LOCALE,
  siteIdentityStructuredDataJson,
  SOCIAL_IMAGE_ALT,
} from '../shared/seo';

export type PageMetadata = {
  title: string;
  description: string;
};

export function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function renderDocument(
  template: string,
  appHtml: string,
  meta: PageMetadata,
  options: {
    route?: string;
    production?: boolean;
  } = {},
) {
  if (!template.includes('<!--app-html-->') || !appHtml) {
    throw new Error('Missing page content during rendering.');
  }

  const route = options.route || '/';

  const pathname =
    route.split(/[?#]/)[0].replace(/\/+$/, '') || '/';

  const pageSeo = getPageSeo(pathname);

  const isNotFound =
    pathname === '/404' || !pageSeo.url;

  const indexable =
    options.production === true && !isNotFound;

  // Use existing route metadata, with pageMeta as the
  // canonical source for each page.
  const title = pageSeo.title || meta.title;
  const description =
    pageSeo.description || meta.description;

  const canonical = pageSeo.url;
  const socialImage = pageSeo.ogImage;

  const imageType = socialImage
    .toLowerCase()
    .split(/[?#]/)[0]
    .endsWith('.png')
      ? 'image/png'
      : 'image/jpeg';

  const headTags = [
    `<meta name="site-mode" content="${
      options.production ? 'production' : 'preview'
    }" />`,

    '<meta property="og:type" content="website" />',

    `<meta property="og:locale" content="${OPEN_GRAPH_LOCALE}" />`,

    `<meta property="og:site_name" content="${escapeHtml(
      siteConfig.name,
    )}" />`,

    `<meta property="og:title" content="${escapeHtml(
      title,
    )}" />`,

    `<meta property="og:description" content="${escapeHtml(
      description,
    )}" />`,

    '<meta name="twitter:card" content="summary_large_image" />',

    `<meta name="twitter:title" content="${escapeHtml(
      title,
    )}" />`,

    `<meta name="twitter:description" content="${escapeHtml(
      description,
    )}" />`,

    // Canonical and social image are available in preview
    // as well as production, except for not-found pages.
    ...(!isNotFound
      ? [
          `<link rel="canonical" href="${escapeHtml(
            canonical,
          )}" />`,

          `<meta property="og:url" content="${escapeHtml(
            canonical,
          )}" />`,

          `<meta property="og:image" content="${escapeHtml(
            socialImage,
          )}" />`,

          `<meta property="og:image:type" content="${imageType}" />`,

          '<meta property="og:image:width" content="1200" />',

          '<meta property="og:image:height" content="630" />',

          `<meta property="og:image:alt" content="${escapeHtml(
            SOCIAL_IMAGE_ALT,
          )}" />`,

          `<meta name="twitter:image" content="${escapeHtml(
            socialImage,
          )}" />`,

          `<meta name="twitter:image:alt" content="${escapeHtml(
            SOCIAL_IMAGE_ALT,
          )}" />`,
        ]
      : []),

    ...(indexable && pathname === '/'
      ? [
          `<script type="application/ld+json" data-site-structured-data>${siteIdentityStructuredDataJson()}</script>`,
        ]
      : []),
  ];

  return template
    .replace(
      /<title>[^<]*<\/title>/,
      `<title>${escapeHtml(title)}</title>`,
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(
        description,
      )}" />`,
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
      `<meta name="robots" content="${
        indexable ? INDEX_ROBOTS : NOINDEX_ROBOTS
      }" />`,
    )
    .replace('<!--page-head-->', headTags.join('\n    '))
    .replace('<!--app-html-->', appHtml);
}