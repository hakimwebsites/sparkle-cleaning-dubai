import { SERVICES, FALLBACK_IMAGE } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { IconArrowRight } from './Icons.jsx';
import { useState } from 'react';

function ServiceImage({ src, alt }) {
  const [current, setCurrent] = useState(src);
  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (current !== FALLBACK_IMAGE) setCurrent(FALLBACK_IMAGE);
      }}
    />
  );
}

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="shell">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">What we clean</span>
          <h2 id="services-title">Cleaning services for every space</h2>
          <p>
            From a single apartment to a full villa or office, choose the service that fits your
            space and send us a request.
          </p>
        </Reveal>

        <div className="cards">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={(i % 3) * 90}>
              <article className="card">
                <div className="card__media">
                  <ServiceImage src={service.image} alt={service.alt} />
                </div>
                <div className="card__body">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <a
                    className="link-arrow"
                    href="#quote"
                    onClick={() => {
                      // Preselect this service in the quotation form.
                      window.dispatchEvent(
                        new CustomEvent('quote:service', { detail: service.value }),
                      );
                    }}
                  >
                    Request a Quote
                    <IconArrowRight />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="services__foot">
          <p>Not sure which service you need? Tell us about your space and we will advise.</p>
          <a className="btn btn--dark" href="#quote">
            Get a Free Quote
          </a>
        </Reveal>
      </div>
    </section>
  );
}
