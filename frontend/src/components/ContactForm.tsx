import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { BRAND } from '../data/brand';
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from '../data/contact';
import { ArrowUpRight, GmailIcon, WhatsAppIcon } from './Icons';

interface ContactFormProps {
  preselectedService?: string;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  details: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'unconfigured'; message: string; handoffBody: string; handoffSubject: string }
  | { status: 'error'; message: string };

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: 'Not decided yet',
  details: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() ?? '';

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.phone.trim() && values.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number or leave it blank.';
  }

  if (!values.service) {
    errors.service = 'Please select the service you need.';
  }

  if (!values.details.trim()) {
    errors.details = 'Please share a brief summary of your project.';
  } else if (values.details.trim().length < 15) {
    errors.details = 'Please add a bit more detail (at least 15 characters).';
  }

  return errors;
}

function formatEnquiryText(values: FormValues): string {
  const lines = [
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
    values.company.trim() ? `Company / Business: ${values.company.trim()}` : null,
    `Service Required: ${values.service}`,
    `Estimated Budget: ${values.budget}`,
    '',
    'Project Details:',
    values.details.trim(),
  ].filter((line): line is string => line !== null);

  return lines.join('\n');
}

export function ContactForm({ preselectedService }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  useEffect(() => {
    if (!preselectedService) return;
    setValues((prev) => ({ ...prev, service: preselectedService }));
    setErrors((prev) => {
      if (!prev.service) return prev;
      const next = { ...prev };
      delete next.service;
      return next;
    });
  }, [preselectedService]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const key = name as keyof FormValues;

    setValues((prev) => ({ ...prev, [key]: value }));

    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }

    if (submitState.status === 'error' || submitState.status === 'unconfigured') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitState.status === 'submitting') return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const field = document.getElementById(`contact-${firstKey}`);
      field?.focus();
      return;
    }

    setErrors({});

    if (!CONTACT_ENDPOINT) {
      const subject = `Project Enquiry — ${values.service}`;
      const body = formatEnquiryText(values);
      setSubmitState({
        status: 'unconfigured',
        message:
          'Online form delivery is not yet connected to a live backend endpoint (set VITE_CONTACT_ENDPOINT to enable direct submissions). Nothing was sent automatically—use either direct handoff option below with your validated details pre-filled.',
        handoffSubject: subject,
        handoffBody: body,
      });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          company: values.company.trim(),
          service: values.service,
          budget: values.budget,
          details: values.details.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission returned status ${response.status}.`);
      }

      setValues(INITIAL_VALUES);
      setSubmitState({
        status: 'success',
        message:
          'Your enquiry has been submitted. We will review the details you shared and get back to you.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'We could not submit your enquiry right now. Please try again, or send it directly via WhatsApp or email.',
      });
    }
  };

  const isSubmitting = submitState.status === 'submitting';

  return (
    <form
      className="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Project enquiry form"
    >
      {!CONTACT_ENDPOINT && (
        <div className="form-notice" role="note">
          <span className="form-notice__dot" aria-hidden="true" />
          <p>
            <strong>Form endpoint not connected yet:</strong> This project does
            not currently have a backend API configured (<code>VITE_CONTACT_ENDPOINT</code>).
            Validation works normally, and after submitting you can send your
            pre-filled enquiry directly via email or WhatsApp.
          </p>
        </div>
      )}

      <div className="enquiry-form__grid">
        <div className="form-field">
          <label htmlFor="contact-fullName" className="form-label">
            Full Name <span className="form-req" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={handleChange}
            className={`form-control${errors.fullName ? ' is-invalid' : ''}`}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'err-fullName' : undefined}
            placeholder="Your full name"
          />
          {errors.fullName && (
            <span id="err-fullName" className="form-error" role="alert">
              {errors.fullName}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-email" className="form-label">
            Email Address <span className="form-req" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange}
            className={`form-control${errors.email ? ' is-invalid' : ''}`}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
            placeholder="you@example.com"
          />
          {errors.email && (
            <span id="err-email" className="form-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-phone" className="form-label">
            Phone Number <span className="form-opt">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            className={`form-control${errors.phone ? ' is-invalid' : ''}`}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            placeholder="+91 ..."
          />
          {errors.phone && (
            <span id="err-phone" className="form-error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-company" className="form-label">
            Company / Business Name <span className="form-opt">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={handleChange}
            className="form-control"
            placeholder="Your business or brand"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-service" className="form-label">
            Service Required <span className="form-req" aria-hidden="true">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={values.service}
            onChange={handleChange}
            className={`form-control form-control--select${errors.service ? ' is-invalid' : ''}`}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'err-service' : undefined}
          >
            <option value="">Select a service</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.service && (
            <span id="err-service" className="form-error" role="alert">
              {errors.service}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-budget" className="form-label">
            Estimated Project Budget <span className="form-opt">(optional)</span>
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={values.budget}
            onChange={handleChange}
            className="form-control form-control--select"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field form-field--full">
          <label htmlFor="contact-details" className="form-label">
            Project Details <span className="form-req" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-details"
            name="details"
            rows={5}
            required
            value={values.details}
            onChange={handleChange}
            className={`form-control form-control--textarea${errors.details ? ' is-invalid' : ''}`}
            aria-invalid={Boolean(errors.details)}
            aria-describedby={errors.details ? 'err-details' : undefined}
            placeholder="Tell us about your business, project requirements, goals and any important details..."
          />
          {errors.details && (
            <span id="err-details" className="form-error" role="alert">
              {errors.details}
            </span>
          )}
        </div>
      </div>

      <div className="enquiry-form__actions">
        <button
          type="submit"
          className="btn btn--primary enquiry-form__submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending Enquiry…' : 'Send Project Enquiry'}
          {!isSubmitting && <ArrowUpRight />}
        </button>
        <span className="enquiry-form__hint">
          Fields marked <span className="form-req">*</span> are required.
        </span>
      </div>

      {submitState.status === 'success' && (
        <div className="form-banner form-banner--success" role="status" aria-live="polite">
          {submitState.message}
        </div>
      )}

      {submitState.status === 'error' && (
        <div className="form-banner form-banner--error" role="alert">
          <p>{submitState.message}</p>
          <div className="form-banner__links">
            <a
              href={BRAND.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <WhatsAppIcon className="brand-icon--sm" />
              Chat on WhatsApp
              <ArrowUpRight />
            </a>
            <a href={BRAND.emailHref} className="btn btn--secondary">
              <GmailIcon className="brand-icon--sm" />
              Email {BRAND.email}
              <ArrowUpRight />
            </a>
          </div>
        </div>
      )}

      {submitState.status === 'unconfigured' && (
        <div className="form-banner form-banner--warn" role="alert">
          <p>{submitState.message}</p>
          <div className="form-banner__links">
            <a
              href={`${BRAND.emailHref}?subject=${encodeURIComponent(submitState.handoffSubject)}&body=${encodeURIComponent(submitState.handoffBody)}`}
              className="btn btn--primary"
            >
              <GmailIcon className="brand-icon--sm" />
              Open Pre-filled Email
              <ArrowUpRight />
            </a>
            <a
              href={`${BRAND.whatsappBaseUrl}?text=${encodeURIComponent(submitState.handoffBody)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <WhatsAppIcon className="brand-icon--sm" />
              Send via WhatsApp
              <ArrowUpRight />
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
