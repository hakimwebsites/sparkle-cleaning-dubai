// ===========================================================================
//  SPARKLE CLEANING DUBAI — CENTRAL CONFIGURATION
// ===========================================================================
//  Edit this file for business settings. Optional Vite environment variables
//  can override the three integration values below; see .env.example.
//
//  SECURITY: VITE_ variables are embedded in the frontend bundle. Never put an
//  API key, password, token, or other private credential in this file or .env.
// ===========================================================================

const env = import.meta.env ?? {};
const clean = (value) => String(value ?? '').trim();

export const CONFIG = {
  BUSINESS_NAME: 'Sparkle Cleaning Dubai',
  TAGLINE: 'A Cleaner Space. A Better Life.',
  LOCATION: 'Dubai, United Arab Emirates',
  // Reserved .example domain: this is intentionally not a real email address.
  EMAIL_PLACEHOLDER: 'hello@sparklecleaningdubai.example',

  // Paste your n8n PRODUCTION webhook URL here when going live.
  // Leave blank (or keep DEMO_MODE true) to prevent all network submissions.
  N8N_WEBHOOK_URL: clean(env.VITE_N8N_WEBHOOK_URL ?? ''),

  // WhatsApp international number: digits only, no "+", spaces, or brackets.
  // Leave blank and all WhatsApp CTAs stay hidden; no business number is invented.
  WHATSAPP_NUMBER: clean(env.VITE_WHATSAPP_NUMBER ?? '971509332671'),

  // true = validate locally and show a demo confirmation; nothing is sent.
  // false = send to N8N_WEBHOOK_URL when a valid URL is configured.
  DEMO_MODE: clean(env.VITE_DEMO_MODE ?? 'true').toLowerCase() !== 'false',
};

export const WEBHOOK_URL = clean(CONFIG.N8N_WEBHOOK_URL);
// A missing webhook always fails safe into demo mode, even if DEMO_MODE=false.
export const IS_DEMO = CONFIG.DEMO_MODE || !WEBHOOK_URL;

export const WHATSAPP_MESSAGE =
  'Hello Sparkle Cleaning Dubai, I would like to request a quotation for your cleaning services.';

// Returns a direct click-to-chat URL only when a valid number is configured.
// Number-less wa.me/?text= URLs open a share/contact picker, not a business
// chat, so they are deliberately not used for quotation CTAs.
export function whatsappUrl(message = WHATSAPP_MESSAGE) {
  const rawNumber = clean(CONFIG.WHATSAPP_NUMBER);
  if (!rawNumber) return null;

  const number = rawNumber.replace(/[\s()+-]/g, '');
  if (!/^\d{7,15}$/.test(number)) return null;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default CONFIG;
