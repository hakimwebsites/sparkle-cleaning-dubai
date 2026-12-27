import { CONFIG, whatsappUrl } from '../config.js';
import { FALLBACK_IMAGE } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { IconWhatsApp, IconSparkle, IconCheck } from './Icons.jsx';
import { useState } from 'react';

const POINTS = [
  'Residential and commercial cleaning options',
  'Clear quotation requests before any booking',
  'Flexible scheduling around your routine',
  'Straightforward communication on WhatsApp',
];

function AboutImage() {
  const [current, setCurrent] = useState('/images/about-team.jpg');
  return (
    <img
      src={current}
      alt="Professional cleaning team in uniform working together in a modern living room"
      loading="lazy"
      decoding="async"
      onError={() => {
        if (current !== FALLBACK_IMAGE) setCurrent(FALLBACK_IMAGE);
      }}
    />
  );
}

export default function About() {
  const waHref = whatsappUrl();

  return (
    <section className="section section--tight" id="about" aria-labelledby="about-title">
      <div className="shell about__grid">
        <Reveal className="section-head about__copy">
          <span className="eyebrow">About us</span>
          <h2 id="about-title">A cleaner, more comfortable Dubai</h2>
          <p>
            {CONFIG.BUSINESS_NAME} is a cleaning service created for homes and workplaces across
            Dubai. We focus on careful, professional cleaning for apartments, villas and offices —
            with an easy enquiry process and clear quotations from the start.
          </p>
          <p>
            Whether you want a one-off deep clean, regular visits to keep your home fresh, or a
            scheduled clean for your office, we make the first step simple: tell us what you need,
            and we will review your request.
          </p>

          <ul className="about__points">
            {POINTS.map((point) => (
              <li className="about__point" key={point}>
                <span className="icon-badge" aria-hidden="true">
                  <IconCheck />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="hero__actions">
            {waHref && (
              <a className="btn btn--whatsapp" href={waHref} target="_blank" rel="noopener noreferrer">
                <IconWhatsApp className="btn__icon" />
                Chat on WhatsApp
              </a>
            )}
            <a className="btn btn--ghost" href="#services">
              Explore our services
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <figure className="about__media">
            <AboutImage />
            <figcaption>
              <IconSparkle />
              Care in every corner, from kitchens to living spaces.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
