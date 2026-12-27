import { useState } from 'react';
import { FAQS } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { IconPlus } from './Icons.jsx';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section className="section section--tight section--mist" id="faq" aria-labelledby="faq-title">
      <div className="shell">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title">Frequently asked questions</h2>
          <p>A few quick answers before you send your enquiry.</p>
        </Reveal>

        <div className="faq">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const triggerId = `faq-trigger-${i}`;
            return (
              <Reveal key={faq.question} delay={i * 60}>
                <div className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <h3 style={{ margin: 0, fontSize: 'inherit', letterSpacing: 'normal' }}>
                    <button
                      type="button"
                      id={triggerId}
                      className="faq-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                    >
                      <span>{faq.question}</span>
                      <span className="faq-item__icon" aria-hidden="true">
                        <IconPlus />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    className="faq-item__panel"
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                  >
                    <div>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
