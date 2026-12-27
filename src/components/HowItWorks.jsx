import { STEPS } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { IconArrowRight } from './Icons.jsx';

export default function HowItWorks() {
  return (
    <section className="section" id="how-it-works" aria-labelledby="steps-title">
      <div className="shell">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">How it works</span>
          <h2 id="steps-title">From enquiry to a cleaner space in four steps</h2>
          <p>No accounts, no complex setup — just a short request and a clear quotation.</p>
        </Reveal>

        <ol className="steps">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 90} className="step">
              <span className="step__num">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {i < STEPS.length - 1 && (
                <span className="step__arrow" aria-hidden="true">
                  <IconArrowRight />
                </span>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
