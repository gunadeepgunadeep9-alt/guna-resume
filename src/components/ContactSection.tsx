import { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

interface ContactFormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMPTY_FORM: ContactFormState = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormState | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const validate = (values: ContactFormState): ContactFormErrors => {
    const next: ContactFormErrors = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please provide a clear subject line.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const cleaned: ContactFormState = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(cleaned),
        });
        if (!response.ok) {
          throw new Error('Could not deliver the message via the configured endpoint.');
        }
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 350));
      }

      try {
        const key = 'et_gunadeep_contact_messages_v1';
        const existing = JSON.parse(window.localStorage.getItem(key) || '[]');
        const updated = [
          { ...cleaned, sentAt: new Date().toISOString() },
          ...(Array.isArray(existing) ? existing : []),
        ].slice(0, 10);
        window.localStorage.setItem(key, JSON.stringify(updated));
      } catch {
        // Ignore storage access errors
      }

      setSubmittedRecord(cleaned);
      setForm(EMPTY_FORM);
      setErrors({});
    } catch {
      setSubmitError(
        `We couldn't submit the message automatically right now. Please try again or email ${PERSONAL_INFO.email} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const buildMailtoHref = (record: ContactFormState) => {
    const subject = encodeURIComponent(record.subject);
    const body = encodeURIComponent(
      `Hi E T Gunadeep,\n\n${record.message}\n\nBest regards,\n${record.fullName}\n(${record.email})`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#2563EB] tabular-nums">
            07 · Get in Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#64748B] sm:text-base">
            Have an opportunity, project idea, or collaboration in mind? Feel free to contact me.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Left Contact Details Column */}
          <div className="surface-glass flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">Direct Contact</h3>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Prefer direct communication? Connect via email, phone, or professional profiles.
              </p>

              <dl className="mt-6 divide-y divide-[#DBEAFE]">
                <div className="flex items-start gap-3.5 py-4 first:pt-0">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <div>
                    <dt className="text-xs font-medium text-[#64748B]">Name</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                      {PERSONAL_INFO.name}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3 py-4">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-[#64748B]">Email</dt>
                      <dd className="mt-0.5 truncate text-sm font-semibold text-[#0F172A]">
                        <a
                          href={`mailto:${PERSONAL_INFO.email}`}
                          className="transition-colors hover:text-[#2563EB]"
                        >
                          {PERSONAL_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PERSONAL_INFO.email)}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#DBEAFE] bg-[#F0F8FF] text-[#475569] transition-colors hover:border-[#7DD3FC] hover:text-[#2563EB]"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-[#2563EB]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3 py-4">
                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">Phone</dt>
                      <dd className="mt-0.5 font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
                        <a
                          href={`tel:${PERSONAL_INFO.phone}`}
                          className="transition-colors hover:text-[#2563EB]"
                        >
                          {PERSONAL_INFO.phone}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PERSONAL_INFO.phone)}
                    aria-label="Copy phone number"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#DBEAFE] bg-[#F0F8FF] text-[#475569] transition-colors hover:border-[#7DD3FC] hover:text-[#2563EB]"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-[#2563EB]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3.5 py-4 last:pb-0">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <div>
                    <dt className="text-xs font-medium text-[#64748B]">Location</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                      {PERSONAL_INFO.location}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-[#DBEAFE] pt-6">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors hover:bg-[#1D4ED8]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#BAE6FD] bg-[#F0F8FF] px-4 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors hover:border-[#38BDF8] hover:text-[#2563EB]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#BAE6FD] bg-[#F0F8FF] px-4 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors hover:border-[#38BDF8] hover:text-[#2563EB]"
              >
                <Github className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Contact Form Column */}
          <div className="surface-glass rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-[#0F172A]">Send a Message</h3>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Fill out the form below for internship inquiries, collaborations, or project
              discussions.
            </p>

            {submittedRecord ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border border-[#BAE6FD] bg-[#F0F8FF] p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                  <div>
                    <h4 className="font-display text-lg font-bold text-[#0F172A]">
                      Message Prepared Successfully
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      Thank you,{' '}
                      <span className="font-semibold text-[#0F172A]">
                        {submittedRecord.fullName}
                      </span>
                      . Your message regarding{' '}
                      <span className="font-semibold text-[#0F172A]">
                        &ldquo;{submittedRecord.subject}&rdquo;
                      </span>{' '}
                      has been recorded. Click below to deliver it directly from your email client
                      to {PERSONAL_INFO.email}.
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref(submittedRecord)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedRecord(null)}
                        className="inline-flex min-h-[42px] items-center rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#334155] transition-colors hover:text-[#0F172A]"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Full Name <span className="text-[#2563EB]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-red-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Email Address <span className="text-[#2563EB]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:outline-none"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#334155]"
                  >
                    Subject <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Internship Opportunity / Project Collaboration"
                    className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:outline-none"
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs text-red-600">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#334155]"
                  >
                    Message <span className="text-[#2563EB]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share details about your role, project, or inquiry..."
                    className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:outline-none"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
