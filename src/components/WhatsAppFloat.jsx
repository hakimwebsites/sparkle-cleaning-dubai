import { whatsappUrl } from '../config.js';
import { IconWhatsApp } from './Icons.jsx';

/**
 * Floating WhatsApp button. Rendered only when a real number is configured in
 * src/config.js, so the demo never links to an invented business number.
 */
export default function WhatsAppFloat() {
  const href = whatsappUrl();
  if (!href) return null;

  return (
    <a
      className="wa-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sparkle Cleaning Dubai on WhatsApp"
    >
      <span className="wa-float__pulse" aria-hidden="true" />
      <span className="wa-float__icon" aria-hidden="true">
        <IconWhatsApp />
      </span>
      <span className="wa-float__label">WhatsApp Us</span>
    </a>
  );
}
