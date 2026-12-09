import { forwardRef, useRef, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const CustomInput = forwardRef(({ label, id, error, ...rest }, ref) => (
  <div className="flex flex-col gap-1.5">
    <label
      htmlFor={id}
      className="font-mono-label text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]"
    >
      {label}
    </label>
    <input
      id={id}
      ref={ref}
      {...rest}
      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:border-[#4C0827] focus:outline-none"
    />
    {error ? <p className="text-xs text-[#b91c1c] dark:text-[#fca5a5]">{error}</p> : null}
  </div>
));

CustomInput.displayName = 'CustomInput';

const INITIAL_FORM = {
  name: '',
  email: '',
  inquiryType: 'OJT / Internship Opportunity',
  contactMethod: 'Email',
  message: '',
  attachCvNote: true,
};

const ContactForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please include at least 10 characters about your inquiry.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage('');
      return;
    }

    const subject = encodeURIComponent(
      `[Portfolio Inquiry — ${formData.inquiryType}] from ${formData.name.trim()}`,
    );
    const bodyLines = [
      `Name: ${formData.name.trim()}`,
      `Reply Email: ${formData.email.trim()}`,
      `Inquiry Type: ${formData.inquiryType}`,
      `Preferred Reply Channel: ${formData.contactMethod}`,
      formData.attachCvNote ? 'CV Note: Please include your latest CV PDF.' : '',
      '',
      'Message:',
      formData.message.trim(),
    ].filter(Boolean);

    const mailtoHref = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join('\n'),
    )}`;

    window.location.href = mailtoHref;
    setStatusMessage(
      `Opening your email client addressed to ${PROFILE.email}. If it did not open, copy the email below.`,
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusMessage(`Copy manually: ${PROFILE.email}`);
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-[var(--ink-primary)]">
            Send a Direct Inquiry
          </h3>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            Validated draft opens in your default mail client to {PROFILE.email}.
          </p>
        </div>

        <button
          type="button"
          onClick={() => nameInputRef.current?.focus()}
          className="cta-neutral font-mono-label cursor-pointer rounded-full px-3 py-1.5 text-xs"
        >
          Focus Name Field
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <CustomInput
            ref={nameInputRef}
            id="contact-name"
            label="Your Name"
            type="text"
            name="name"
            placeholder="Alex Santos"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            required
          />

          <CustomInput
            id="contact-email"
            label="Email Address"
            type="email"
            name="email"
            placeholder="alex@company.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            required
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-type"
              className="font-mono-label text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]"
            >
              Purpose
            </label>
            <select
              id="contact-type"
              name="inquiryType"
              value={formData.inquiryType}
              onChange={handleChange}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[#4C0827] focus:outline-none"
            >
              <option value="OJT / Internship Opportunity">OJT / Internship Opportunity</option>
              <option value="APC Academic / Org Collaboration">APC Academic / Org Collaboration</option>
              <option value="Web or Systems Project">Web or Systems Project</option>
            </select>
          </div>

          <fieldset className="flex flex-col justify-center gap-2 border-0 p-0 m-0">
            <legend className="font-mono-label text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Preferred Reply
            </legend>
            <div className="flex items-center gap-5 pt-1 text-sm text-[var(--ink-primary)]">
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="contactMethod"
                  value="Email"
                  checked={formData.contactMethod === 'Email'}
                  onChange={handleChange}
                  className="accent-[#4C0827]"
                />
                <span>Email</span>
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="contactMethod"
                  value="LinkedIn"
                  checked={formData.contactMethod === 'LinkedIn'}
                  onChange={handleChange}
                  className="accent-[#4C0827]"
                />
                <span>LinkedIn</span>
              </label>
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-message"
            className="font-mono-label text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]"
          >
            Message / Details
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Share role details, collaboration scope, or questions..."
            value={formData.message}
            onChange={handleChange}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:border-[#4C0827] focus:outline-none"
          />
          {errors.message ? (
            <p className="text-xs text-[#b91c1c] dark:text-[#fca5a5]">{errors.message}</p>
          ) : null}
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[var(--ink-muted)]">
          <input
            type="checkbox"
            name="attachCvNote"
            checked={formData.attachCvNote}
            onChange={handleChange}
            className="h-4 w-4 accent-[#4C0827]"
          />
          <span>Request a PDF copy of my latest Curriculum Vitae</span>
        </label>

        {statusMessage ? (
          <div
            role="status"
            className="rounded-lg border border-[#4C0827] bg-[var(--bg-linen)] px-4 py-3 text-xs text-[var(--ink-primary)]"
          >
            {statusMessage}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            className="cta-neutral inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Compose Inquiry</span>
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="cta-neutral inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied {PROFILE.email}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy {PROFILE.email}</span>
              </>
            )}
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Direct Mailto</span>
          </a>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
