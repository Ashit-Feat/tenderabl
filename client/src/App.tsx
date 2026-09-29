import { useEffect, useRef } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { SiteHeader, SiteFooter } from './components/Layout';
import { ContactProvider } from './lib/contact';
import { pageMeta } from './content/site';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import Platform from './pages/Platform';
import { WorkspacesPage } from './pages/Workspaces';
import AIControl from './pages/AIControl';
import PublicSector from './pages/PublicSector';
import Integrations from './pages/Integrations';
import {
  absoluteSiteUrl,
  INDEX_ROBOTS,
  NOINDEX_ROBOTS,
  siteIdentityStructuredDataJson,
  SOCIAL_IMAGE_ALT,
  SOCIAL_IMAGE_PATH,
} from '../../shared/seo';

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.append(meta);
  }
  meta.content = content;
}

function removeMeta(attribute: 'name' | 'property', key: string) {
  document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove();
}

export default function App() {
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  useEffect(() => {
    const meta = pageMeta[location.pathname] || pageMeta['/404'];
    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    const isPublicPage = Object.hasOwn(pageMeta, location.pathname) && location.pathname !== '/404';
    const production =
      document.querySelector('meta[name="site-mode"]')?.getAttribute('content') === 'production';
    upsertMeta('name', 'robots', production && isPublicPage ? INDEX_ROBOTS : NOINDEX_ROBOTS);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (production && isPublicPage) {
      const url = meta.url;
      const link = canonical || document.createElement('link');
      link.rel = 'canonical';
      link.href = url;
      if (!canonical) document.head.append(link);
      upsertMeta('property', 'og:url', url);
      const image = meta.ogImage || absoluteSiteUrl(SOCIAL_IMAGE_PATH);
      upsertMeta('property', 'og:image', image);
      upsertMeta('property', 'og:image:type', 'image/png');
      upsertMeta('property', 'og:image:width', '1200');
      upsertMeta('property', 'og:image:height', '630');
      upsertMeta('property', 'og:image:alt', SOCIAL_IMAGE_ALT);
      upsertMeta('name', 'twitter:image', image);
      upsertMeta('name', 'twitter:image:alt', SOCIAL_IMAGE_ALT);
    } else {
      canonical?.remove();
      for (const property of [
        'og:url',
        'og:image',
        'og:image:type',
        'og:image:width',
        'og:image:height',
        'og:image:alt',
      ])
        removeMeta('property', property);
      for (const name of ['twitter:image', 'twitter:image:alt']) removeMeta('name', name);
    }
    let structuredData = document.head.querySelector<HTMLScriptElement>(
      'script[data-site-structured-data]',
    );
    if (production && isPublicPage && location.pathname === '/') {
      if (!structuredData) {
        structuredData = document.createElement('script');
        structuredData.type = 'application/ld+json';
        structuredData.dataset.siteStructuredData = '';
        document.head.append(structuredData);
      }
      structuredData.text = siteIdentityStructuredDataJson();
    } else structuredData?.remove();
    if (location.hash) {
      requestAnimationFrame(() => {
        try {
          const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
          if (target) {
            target.scrollIntoView();
            if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
          }
        } catch {
          /* Ignore malformed fragments. */
        } finally {
          window.history.replaceState(null, '', location.pathname + location.search);
        }
      });
    } else if (previousPath.current !== location.pathname) {
      window.scrollTo(0, 0);
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
    previousPath.current = location.pathname;
  }, [location]);
  return (
    <ContactProvider>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/workspaces" element={<WorkspacesPage />} />
          <Route path="/ai-and-control" element={<AIControl />} />
          <Route path="/public-sector" element={<PublicSector />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/get-started" element={<Contact />} />
          <Route path="/privacy" element={<Legal type="privacy" />} />
          <Route path="/terms" element={<Legal type="terms" />} />
          <Route
            path="*"
            element={
              <section className="not-found section">
                <div className="container narrow">
                  <p className="eyebrow">404 / Page not found</p>
                  <h1>
                    Let’s get you
                    <br />
                    back on track.
                  </h1>
                  <p>That page isn’t available. Explore Tenderabl from the homepage.</p>
                  <Link className="button button-primary" to="/">
                    Back to Tenderabl →
                  </Link>
                </div>
              </section>
            }
          />
        </Routes>
      </main>
      <SiteFooter />
    </ContactProvider>
  );
}