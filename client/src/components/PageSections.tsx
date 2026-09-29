import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PrimaryCTA } from './Layout';

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  link,
  ctaLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  link?: { href: string; label: string };
  ctaLabel?: string;
}) {
  return (
    <section className={`page-hero${children ? ' has-visual' : ''}`}>
      <div className="container">
        <p className="page-breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{eyebrow}</span>
        </p>
        <div className="page-hero-grid">
          <div className="page-hero-copy">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="page-lead">{description}</p>
            <div className="page-hero-actions">
              {ctaLabel ? (
                <Link className="button button-primary" to="/get-started#request-walkthrough">
                  {ctaLabel}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              ) : (
                <PrimaryCTA />
              )}
              {link && (
                <Link className="text-link" to={link.href}>
                  {link.label}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
          {children && <div className="page-hero-visual">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function PageMenu({ items }: { items: { id: string; label: string }[] }) {
  const { pathname, hash } = useLocation();
  // URL fragments are not sent to the server; apply their active state after hydration.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return (
    <nav className="page-menu" aria-label="On this page">
      <div className="container">
        <span className="page-menu-label">On this page</span>
        <div>
          {items.map((item) => (
            <Link
              key={item.id}
              to={`${pathname}#${item.id}`}
              aria-current={hydrated && hash === `#${item.id}` ? 'location' : undefined}
            >
              {item.label}
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="detail-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {children && <div className="detail-description">{children}</div>}
    </div>
  );
}

export function CapabilityGrid({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="capability-grid">
      {items.map((item) => (
        <article key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

export function PageClosing({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="page-closing">
      <div className="container">
        <div>
          <p className="eyebrow">Request a Product Walkthrough</p>
          <h2>{title}</h2>
          <div className="page-closing-copy">{children}</div>
        </div>
        <PrimaryCTA />
      </div>
    </section>
  );
}
