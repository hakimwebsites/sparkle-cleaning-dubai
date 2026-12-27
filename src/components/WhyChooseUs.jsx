import { WHY_ITEMS } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { ICON_MAP, IconCheck } from './Icons.jsx';

export default function WhyChooseUs() {
  return (
    <section className="section section--dark" id="why-us" aria-labelledby="why-title">
      <div className="shell">
        <Reveal className="section-head">
          <span className="eyebrow">Why choose us</span>
          <h2 id="why-title">A simple, professional way to book a clean</h2>
          <p>
            Everything is designed to make your enquiry easy — from the first message to a
            confirmed booking.
          </p>
        </Reveal>

        <div className="why-grid">
          {WHY_ITEMS.map((item, i) => {
            const Icon = ICON_MAP[item.icon] || IconCheck;
            return (
              <Reveal key={item.title} delay={(i % 3) * 90}>
                <article className="why-item">
                  <span className="icon-badge" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
