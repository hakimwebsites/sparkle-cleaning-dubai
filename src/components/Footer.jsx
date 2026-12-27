import { CONFIG, IS_DEMO } from '../config.js';
import { NAV_LINKS, SERVICES } from '../data/site.js';
import { IconSparkle, IconInfo } from './Icons.jsx';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#home" className="brand" style={{ color: 'var(--white)' }}>
              <span className="brand__mark" aria-hidden="true">
                <IconSparkle />
              </span>
              <span>
                Sparkle Cleaning
                <small style={{ color: 'var(--mist-400)' }}>Dubai</small>
              </span>
            </a>
            <p>
              {CONFIG.TAGLINE} Professional home and office cleaning services across Dubai, UAE.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h4>Explore</h4>
            <ul className="footer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#quote">Get a Free Quote</a>
              </li>
            </ul>
          </nav>

          <div>
            <h4>Services</h4>
            <ul className="footer__links">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services">{service.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <div className="footer__contact">
              <span>{CONFIG.EMAIL_PLACEHOLDER}</span>
              <span>Placeholder email — update in src/config.js</span>
              <a href="#contact">{CONFIG.LOCATION}</a>
              <span>Residential &amp; commercial cleaning</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__legal">
            <span>© {year} {CONFIG.BUSINESS_NAME}. All rights reserved.</span>
            <span title="Placeholder — add a real privacy policy page before launch">
              Privacy Policy (placeholder)
            </span>
          </div>
          <p className="footer__disclaimer">
            <IconInfo />
            <span>
              Demonstration project: Sparkle Cleaning Dubai is a fictional business created by Hakim
              Digital to showcase web design and automation services. Contact details and WhatsApp
              number are placeholders until replaced.{' '}
              {IS_DEMO
                ? 'Demo mode accepts no real enquiries and collects or stores no customer data.'
                : 'This demo source is configured to send enquiries to its webhook; review that workflow’s privacy and data-handling settings before launch.'}{' '}
              Photography: Pexels (free to use under the Pexels license).
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
