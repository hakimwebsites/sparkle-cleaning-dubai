import { CONFIG, whatsappUrl } from '../config.js';
import { FALLBACK_IMAGE } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { IconWhatsApp, IconMail, IconPin, IconInfo } from './Icons.jsx';
import { useState } from 'react';

export default function Contact() {
  const waHref = whatsappUrl();
  const [imgSrc, setImgSrc] = useState('/images/dubai-skyline.jpg');

  return (
    <section className="section section--dark" id="contact" aria-labelledby="contact-title">
      <div className="shell contact__grid">
        <Reveal className="section-head" style={{ marginBottom: 0 }}>
          <span className="eyebrow">Contact</span>
          <h2 id="contact-title">Let’s talk about your cleaning request</h2>
          <p>
            {waHref
              ? 'Ready to request a quotation? Send us the details through the form, or reach us directly on WhatsApp. We serve homes and offices across Dubai.'
              : 'Ready to request a quotation? Send us the details through the form. WhatsApp is hidden until a real business number is configured. We serve homes and offices across Dubai.'}
          </p>

          <div className="contact__actions">
            <a className="btn btn--primary btn--lg" href="#quote">
              Get a Free Quote
            </a>
            {waHref ? (
              <a className="btn btn--whatsapp btn--lg" href={waHref} target="_blank" rel="noopener noreferrer">
                <IconWhatsApp className="btn__icon" />
                WhatsApp Us
              </a>
            ) : (
              <a className="btn btn--ghost btn--lg" href="#quote">
                Request a Quote
              </a>
            )}
          </div>

          <ul className="contact__list">
            <li className="contact__row">
              <span className="icon-badge" aria-hidden="true">
                <IconWhatsApp style={{ fill: 'currentColor', stroke: 'none' }} />
              </span>
              <div>
                <strong>WhatsApp</strong>
                <span>{waHref ? 'Tap the button above to start a chat' : 'Number not configured yet (demo placeholder)'}</span>
              </div>
            </li>
            <li className="contact__row">
              <span className="icon-badge" aria-hidden="true">
                <IconMail />
              </span>
              <div>
                <strong>Email (placeholder)</strong>
                <span>{CONFIG.EMAIL_PLACEHOLDER}</span>
              </div>
            </li>
            <li className="contact__row">
              <span className="icon-badge" aria-hidden="true">
                <IconPin />
              </span>
              <div>
                <strong>Location</strong>
                <span>{CONFIG.LOCATION}</span>
              </div>
            </li>
          </ul>

          <p className="contact__note">
            <IconInfo />
            Sparkle Cleaning Dubai is a fictional demonstration business. The email address and
            WhatsApp number are placeholders until the client provides real contact details.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <figure className="contact__media">
            <img
              src={imgSrc}
              alt="Dubai skyline with the Burj Khalifa at sunrise, representing the areas we serve"
              loading="lazy"
              decoding="async"
              onError={() => {
                if (imgSrc !== FALLBACK_IMAGE) setImgSrc(FALLBACK_IMAGE);
              }}
            />
            <figcaption>
              <IconPin />
              Serving communities across Dubai, UAE
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
