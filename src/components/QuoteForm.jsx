import { useEffect, useMemo, useRef, useState } from 'react';
import { CONFIG, IS_DEMO, whatsappUrl } from '../config.js';
import {
  SERVICES,
  AREAS,
  PROPERTY_TYPES,
  TIME_SLOTS,
  PROPERTY_SIZES,
} from '../data/site.js';
import Reveal from './Reveal.jsx';
import { IconCheck, IconAlert, IconSend, IconShield, IconClock, IconQuote, IconInfo } from './Icons.jsx';

const EMPTY_FORM = {
  name: '',
  phone: '',
  email: '',
  service: '',
  area: '',
  propertyType: '',
  preferredDate: '',
  preferredTime: '',
  propertySize: '',
  message: '',
};

const REQUIRED_FIELDS = ['name', 'phone', 'email', 'service', 'area', 'propertyType'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts international formats such as +971 50 123 4567 or 0500000000.
const PHONE_RE = /^\+?[0-9][0-9\s\-()]{6,19}$/;

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (!PHONE_RE.test(values.phone.trim())) {
    errors.phone = 'Enter a valid phone number, e.g. +971 50 123 4567.';
  } else {
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'Enter a valid phone number, e.g. +971 50 123 4567.';
    }
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Enter a valid email address, e.g. name@example.com.';
  }

  if (!values.service) errors.service = 'Please choose a cleaning service.';
  if (!values.area) errors.area = 'Please choose your area in Dubai.';
  if (!values.propertyType) errors.propertyType = 'Please choose a property type.';

  if (values.preferredDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${values.preferredDate}T00:00:00`);
    if (Number.isNaN(chosen.getTime())) {
      errors.preferredDate = 'Please choose a valid date.';
    } else if (chosen < today) {
      errors.preferredDate = 'Please choose today or a future date.';
    }
  }

  return errors;
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <span className="field__error" id={id} role="alert">
      <IconAlert />
      {message}
    </span>
  );
}

export default function QuoteForm() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: null });
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const formRef = useRef(null);
  const statusRef = useRef(null);
  const waHref = whatsappUrl();

  const today = useMemo(() => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }, []);

  // Service cards can preselect a service via the "quote:service" event.
  useEffect(() => {
    const onSelect = (event) => {
      const service = event?.detail;
      if (!service) return;
      setValues((v) => ({ ...v, service }));
      setErrors((e) => ({ ...e, service: undefined }));
      setStatus({ type: 'idle', message: null });
    };
    window.addEventListener('quote:service', onSelect);
    return () => window.removeEventListener('quote:service', onSelect);
  }, []);

  const update = (field) => (event) => {
    const value = event.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    // Clear the error as soon as the customer starts correcting the field.
    setErrors((e) => {
      if (!e[field]) return e;
      const next = { ...e };
      delete next[field];
      return next;
    });
    if (status.type !== 'idle') setStatus({ type: 'idle', message: null });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return; // guard against duplicate submissions

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', message: 'Please check the highlighted fields and try again.' });
      const firstField = Object.keys(nextErrors)[0];
      const node = formRef.current?.querySelector(`[name="${firstField}"]`);
      node?.focus();
      return;
    }

    const payload = {
      source: 'sparkle-cleaning-website',
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      service: values.service,
      area: values.area,
      propertyType: values.propertyType,
      preferredDate: values.preferredDate,
      preferredTime: values.preferredTime,
      propertySize: values.propertySize,
      message: values.message.trim(),
    };

    submittingRef.current = true;
    setSubmitting(true);
    setStatus({ type: 'idle', message: null });

    try {
      if (IS_DEMO) {
        // Demonstration mode: validate and confirm locally. Nothing is sent
        // anywhere and no customer data is stored.
        await new Promise((resolve) => setTimeout(resolve, 900));
        setStatus({
          type: 'success',
          message: (
            <>
              <strong>Demo submission complete — nothing was sent.</strong>
              This is a demonstration project, so your details were validated in the browser only.
              Connect a real n8n webhook in <code>src/config.js</code> and set{' '}
              <code>DEMO_MODE: false</code> to receive live enquiries.
            </>
          ),
        });
      } else {
        const response = await fetch(CONFIG.N8N_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`The webhook responded with status ${response.status}.`);
        }

        setStatus({
          type: 'success',
          message: (
            <>
              <strong>Thank you — your request has been received.</strong>
              Our team will review the details and come back to you with a clear quotation.
            </>
          ),
        });
        setValues(EMPTY_FORM);
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: (
          <>
            <strong>We could not send your request.</strong>
            {error instanceof Error ? ` ${error.message}` : ' Please try again.'}{' '}
            {waHref ? (
              <>
                You can also reach us directly on{' '}
                <a href={waHref} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
                  WhatsApp
                </a>
                .
              </>
            ) : (
              'Please try again in a moment.'
            )}
          </>
        ),
      });
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (status.type !== 'idle' && statusRef.current) {
      statusRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [status]);

  const errorCount = Object.keys(errors).length;

  return (
    <section className="section" id="quote" aria-labelledby="quote-title">
      <div className="shell">
        <Reveal>
          <div className="quote">
            <aside className="quote__aside">
              <span className="demo-badge">
                <IconInfo />
                {IS_DEMO ? 'Demo mode — no data is sent' : 'Enquiry form — webhook connected'}
              </span>
              <h2 id="quote-title">Request your free quotation</h2>
              <p>
                Tell us a little about your space and what you need cleaned. We review every request
                and reply with a clear quotation.
              </p>

              <ul className="quote__points">
                <li className="quote__point">
                  <span className="icon-badge" aria-hidden="true">
                    <IconQuote />
                  </span>
                  <div>
                    <strong>Clear quotation requests</strong>
                    <span>Share your property details and preferred schedule.</span>
                  </div>
                </li>
                <li className="quote__point">
                  <span className="icon-badge" aria-hidden="true">
                    <IconClock />
                  </span>
                  <div>
                    <strong>Easy communication</strong>
                    <span>Prefer WhatsApp? Message us directly instead.</span>
                  </div>
                </li>
                <li className="quote__point">
                  <span className="icon-badge" aria-hidden="true">
                    <IconShield />
                  </span>
                  <div>
                    <strong>{IS_DEMO ? 'Your details stay in this demo' : 'Your enquiry goes to the webhook'}</strong>
                    <span>
                      {IS_DEMO
                        ? 'Nothing is stored in your browser or shared anywhere else.'
                        : 'Review the configured workflow’s privacy and data-handling settings.'}
                    </span>
                  </div>
                </li>
              </ul>

              {waHref && (
                <a className="btn btn--whatsapp" href={waHref} target="_blank" rel="noopener noreferrer">
                  Or chat on WhatsApp
                </a>
              )}
            </aside>

            <form className="form" ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="form__grid">
                <div className={`field ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="q-name">
                    Full name <span className="req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="q-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Ahmed Khan"
                    value={values.name}
                    onChange={update('name')}
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'q-name-error' : undefined}
                  />
                  <FieldError id="q-name-error" message={errors.name} />
                </div>

                <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                  <label htmlFor="q-phone">
                    Phone number <span className="req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="q-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+971 50 123 4567"
                    value={values.phone}
                    onChange={update('phone')}
                    aria-required="true"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'q-phone-error' : undefined}
                  />
                  <FieldError id="q-phone-error" message={errors.phone} />
                </div>

                <div className={`field field--full ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="q-email">
                    Email address <span className="req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="q-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    value={values.email}
                    onChange={update('email')}
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'q-email-error' : undefined}
                  />
                  <FieldError id="q-email-error" message={errors.email} />
                </div>

                <div className={`field ${errors.service ? 'has-error' : ''}`}>
                  <label htmlFor="q-service">
                    Cleaning service <span className="req" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="q-service"
                    name="service"
                    value={values.service}
                    onChange={update('service')}
                    aria-required="true"
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'q-service-error' : undefined}
                  >
                    <option value="">Choose a service</option>
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.value}>
                        {service.name}
                      </option>
                    ))}
                    <option value="Other">Other / not sure</option>
                  </select>
                  <FieldError id="q-service-error" message={errors.service} />
                </div>

                <div className={`field ${errors.area ? 'has-error' : ''}`}>
                  <label htmlFor="q-area">
                    Area in Dubai <span className="req" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="q-area"
                    name="area"
                    value={values.area}
                    onChange={update('area')}
                    aria-required="true"
                    aria-invalid={Boolean(errors.area)}
                    aria-describedby={errors.area ? 'q-area-error' : undefined}
                  >
                    <option value="">Choose your area</option>
                    {AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                  <FieldError id="q-area-error" message={errors.area} />
                </div>

                <div className={`field ${errors.propertyType ? 'has-error' : ''}`}>
                  <label htmlFor="q-property">
                    Property type <span className="req" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="q-property"
                    name="propertyType"
                    value={values.propertyType}
                    onChange={update('propertyType')}
                    aria-required="true"
                    aria-invalid={Boolean(errors.propertyType)}
                    aria-describedby={errors.propertyType ? 'q-property-error' : undefined}
                  >
                    <option value="">Choose a property type</option>
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <FieldError id="q-property-error" message={errors.propertyType} />
                </div>

                <div className={`field ${errors.preferredDate ? 'has-error' : ''}`}>
                  <label htmlFor="q-date">Preferred cleaning date</label>
                  <input
                    id="q-date"
                    name="preferredDate"
                    type="date"
                    min={today}
                    value={values.preferredDate}
                    onChange={update('preferredDate')}
                    aria-invalid={Boolean(errors.preferredDate)}
                    aria-describedby={errors.preferredDate ? 'q-date-error' : undefined}
                  />
                  <FieldError id="q-date-error" message={errors.preferredDate} />
                </div>

                <div className="field">
                  <label htmlFor="q-time">Preferred time</label>
                  <select id="q-time" name="preferredTime" value={values.preferredTime} onChange={update('preferredTime')}>
                    <option value="">Any time works</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="q-size">Approximate property size (optional)</label>
                  <select id="q-size" name="propertySize" value={values.propertySize} onChange={update('propertySize')}>
                    <option value="">Not specified</option>
                    {PROPERTY_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field field--full">
                  <label htmlFor="q-message">Additional message</label>
                  <textarea
                    id="q-message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your space, any specific requests, or the best time to reach you."
                    value={values.message}
                    onChange={update('message')}
                  />
                  <span className="field__hint">Optional — but helpful for a more accurate quotation.</span>
                </div>
              </div>

              {status.type !== 'idle' && (
                <div
                  ref={statusRef}
                  className={`form-status ${status.type === 'success' ? 'form-status--success' : 'form-status--error'}`}
                  role={status.type === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  style={{ marginTop: '1.25rem' }}
                >
                  {status.type === 'success' ? <IconCheck /> : <IconAlert />}
                  <div>{status.message}</div>
                </div>
              )}

              <div className="form__footer">
                <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={submitting}>
                  {submitting ? (
                    <>
                      <span className="spinner" aria-hidden="true" />
                      Sending your request…
                    </>
                  ) : (
                    <>
                      <IconSend className="btn__icon" />
                      {IS_DEMO ? 'Submit demo request' : 'Send my quotation request'}
                    </>
                  )}
                </button>
                <p className="form__legal">
                  {errorCount > 0
                    ? `${errorCount} field${errorCount > 1 ? 's' : ''} need your attention. `
                    : ''}
                  Fields marked <span aria-hidden="true">*</span> are required.{' '}
                  {IS_DEMO
                    ? 'This demonstration does not use browser storage, and nothing is sent to a server.'
                    : 'This demonstration does not use browser storage; live enquiries are sent to the configured webhook.'}
                </p>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
