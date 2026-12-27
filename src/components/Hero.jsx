import { CONFIG, whatsappUrl } from '../config.js';
import { TRUST_ITEMS, FALLBACK_IMAGE } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { ICON_MAP, IconWhatsApp, IconSparkle, IconShield, IconCheck } from './Icons.jsx';
import { useState } from 'react';

function SmartImage({ src, alt, className, ...rest }) {
  const [current, setCurrent] = useState(src);
  return (
    <img
      src={current}
      alt={alt}
      className={className}
      onError={() => {
        if (current !== FALLBACK_IMAGE) setCurrent(FALLBACK_IMAGE);
      }}
      {...rest}
    />
  );
}

export default function Hero() {
  const waHref = whatsappUrl();

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <div className="hero__copy">
          <Reveal>
            <span className="eyebrow">Home &amp; Office Cleaning · Dubai</span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="hero__title" id="hero-title">
              A Cleaner Space.{' '}
              <br />
              <span className="accent">A Better Life.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="hero__lead">
              Professional home and office cleaning services across Dubai. Book reliable cleaning
              services with ease and enjoy a spotless space.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="hero__actions">
              <a className="btn btn--primary btn--lg" href="#quote">
                Get a Free Quote
              </a>
              {waHref && (
                <a
                  className="btn btn--whatsapp btn--lg"
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconWhatsApp className="btn__icon" />
                  WhatsApp Us
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="hero__note">
              <IconCheck />
              Tell us what you need — we review every request and reply with a clear quotation.
            </p>
          </Reveal>
        </div>

        <Reveal className="hero__media" delay={200}>
          <div className="hero__ring" aria-hidden="true" />
          <div className="hero__frame">
            <span className="hero__chip">
              <IconSparkle />
              {CONFIG.BUSINESS_NAME}
            </span>
            <SmartImage
              src="/images/hero-cleaner.jpg"
              alt="Professional cleaner in uniform vacuuming a modern apartment living room"
              fetchPriority="high"
            />
          </div>
          <div className="hero__float">
            <span className="icon-badge" aria-hidden="true">
              <IconShield />
            </span>
            <div>
              <strong>Residential &amp; commercial cleaning</strong>
              <span>Apartments, villas and offices across Dubai.</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TrustBar() {
  return (
    <div className="trustbar" aria-label="Service highlights">
      <div className="shell">
        <ul className="trustbar__grid">
          {TRUST_ITEMS.map((item, i) => {
            const Icon = ICON_MAP[item.icon] || IconCheck;
            return (
              <li className="trustbar__item" key={item.label}>
                <span className="icon-badge" aria-hidden="true">
                  <Icon />
                </span>
                <span>{item.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
