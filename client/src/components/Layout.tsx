import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { messaging, navigation } from '../content/site';
import { useContact } from '../lib/contact';

export function PrimaryCTA({ light = false }: { light?: boolean }) {
  return (
    <Link className={`button ${light ? 'button-light' : 'button-primary'}`} to={messaging.ctaHref}>
      {messaging.cta}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [location.key]);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1051px)');
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [open]);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Tenderabl home">
          <img src="/brand/tenderabl-logo.svg" width="190" height="35" alt="Tenderabl" />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              aria-current={location.pathname === item.href ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-cta">
          <PrimaryCTA />
        </div>
        <button
          ref={menuButton}
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              aria-current={location.pathname === item.href ? 'page' : undefined}
            >
              {item.label}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          ))}
          <PrimaryCTA />
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { contactEmail } = useContact();
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link to="/" aria-label="Tenderabl home">
            <img src="/brand/tenderabl-logo-light.svg" width="208" height="38" alt="Tenderabl" />
          </Link>
          <p>{messaging.descriptor}</p>
          <p className="brand-signoff">
            {messaging.signOff.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </div>
        <div className="footer-links">
          <h2 className="footer-label">Explore Tenderabl</h2>
          {navigation.slice(0, 3).map((item) => (
            <Link key={item.label} to={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="footer-links">
          <h2 className="footer-label">Find your fit</h2>
          {navigation.slice(3).map((item) => (
            <Link key={item.label} to={item.href}>
              {item.label}
            </Link>
          ))}
          <Link to="/get-started">Implementation & Contact</Link>
          {/* {contactEmail && (
            <a href={`mailto:${contactEmail}`}>
              {contactEmail}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )} */}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Tenderabl. All rights reserved.</span>
        <div>
          <Link to="/privacy">Privacy Notice</Link>
          <Link to="/terms">Website Terms</Link>
        </div>
      </div>
    </footer>
  );
}
