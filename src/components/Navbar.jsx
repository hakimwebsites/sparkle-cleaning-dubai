import { useCallback, useEffect, useRef, useState } from 'react';
import { CONFIG, whatsappUrl } from '../config.js';
import { NAV_LINKS } from '../data/site.js';
import { IconMenu, IconClose, IconChevronRight, IconWhatsApp, IconSparkle } from './Icons.jsx';

function Brand({ tabIndex }) {
  return (
    <a href="#home" className="brand" aria-label={`${CONFIG.BUSINESS_NAME} — home`} tabIndex={tabIndex}>
      <span className="brand__mark" aria-hidden="true">
        <IconSparkle />
      </span>
      <span>
        Sparkle Cleaning
        <small>Dubai</small>
      </span>
    </a>
  );
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const closeButtonRef = useRef(null);
  const returnFocusRef = useRef(null);
  const waHref = whatsappUrl();

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track which section is currently in view for the nav underline.
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Keep closed dialog content out of the browser's focus order as well as
  // the accessibility tree. The attribute also works in browsers without the
  // JavaScript inert property.
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    if (menuOpen) menu.removeAttribute('inert');
    else menu.setAttribute('inert', '');
  }, [menuOpen]);

  // Enter the dialog, lock background scrolling, and remember where focus
  // came from so closing the menu can restore it.
  useEffect(() => {
    if (!menuOpen) return undefined;

    returnFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) return;
    const returnTo = returnFocusRef.current;
    // Do not steal focus on the initial page load; only restore after a close.
    if (!returnTo) return;
    returnFocusRef.current = null;
    if (returnTo instanceof HTMLElement && returnTo.isConnected) returnTo.focus();
    else toggleRef.current?.focus();
  }, [menuOpen]);

  // A modal navigation dialog needs a keyboard focus loop. Escape closes it;
  // Tab and Shift+Tab stay within the visible menu controls.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== 'Tab') return;

      const menu = menuRef.current;
      if (!menu) return;
      const focusable = Array.from(menu.querySelectorAll(FOCUSABLE)).filter(
        (element) => element.tabIndex !== -1 && element.getClientRects().length > 0,
      );
      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      const outside = !menu.contains(current);

      if (event.shiftKey && (current === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="shell nav__inner">
          <Brand />

          <nav className="nav__links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href.slice(1) ? 'true' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__cta">
            {waHref && (
              <a className="btn btn--whatsapp" href={waHref} target="_blank" rel="noopener noreferrer">
                <IconWhatsApp className="btn__icon" />
                WhatsApp Us
              </a>
            )}
            <a className="btn btn--primary" href="#quote">
              Get a Free Quote
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <IconMenu />
          </button>
        </div>
      </header>

      <div
        className={`menu-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <div
        ref={menuRef}
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu__top">
          <Brand tabIndex={menuOpen ? 0 : -1} />
          <button
            ref={closeButtonRef}
            type="button"
            className="mobile-menu__close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            tabIndex={menuOpen ? 0 : -1}
          >
            <IconClose />
          </button>
        </div>

        <nav aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              {link.label}
              <IconChevronRight />
            </a>
          ))}
        </nav>

        <div className="mobile-menu__actions">
          <a
            className="btn btn--primary btn--lg btn--block"
            href="#quote"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            Get a Free Quote
          </a>
          {waHref && (
            <a
              className="btn btn--whatsapp btn--lg btn--block"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              <IconWhatsApp className="btn__icon" />
              WhatsApp Us
            </a>
          )}
        </div>
      </div>
    </>
  );
}
