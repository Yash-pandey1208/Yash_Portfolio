import React, { useState, useMemo } from 'react';
import {
  ArrowUpRight,
  Copy,
  Check,
  Mail,
  Info,
} from 'lucide-react';
import { PERSONAL_INFO, CONTACT_CONFIG } from '../data/portfolioData';
import {
  EMAIL_REGEX,
  buildGmailComposeUrl,
  buildMailtoUrl,
  formatMessageForClipboard,
} from '../utils/contact';

interface ContactProps {
  onCopyText: (text: string, label: string) => void;
  onNotify: (message: string) => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC<ContactProps> = ({ onCopyText, onNotify }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [draftState, setDraftState] = useState<'idle' | 'ready' | 'opened'>('idle');
  const [submissionState, setSubmissionState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const gmailComposeUrl = useMemo(
    () =>
      buildGmailComposeUrl(CONTACT_CONFIG.recipientEmail, {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      }),
    [formData.name, formData.email, formData.subject, formData.message]
  );

  const mailtoUrl = useMemo(
    () =>
      buildMailtoUrl(CONTACT_CONFIG.recipientEmail, {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      }),
    [formData.name, formData.email, formData.subject, formData.message]
  );

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address so I can reply.';
    }
    if (trimmedSubject.length < 3) {
      errors.subject = 'Please provide a brief subject line (at least 3 characters).';
    }
    if (trimmedMessage.length < 10) {
      errors.message = 'Please include a short message (at least 10 characters).';
    }

    return errors;
  };

  const handleFieldChange = (
    field: keyof typeof formData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (draftState !== 'idle') setDraftState('idle');
    if (submissionState !== 'idle') {
      setSubmissionState('idle');
      setSubmissionMessage('');
    }
  };

  const handleCopyEmail = () => {
    onCopyText(CONTACT_CONFIG.recipientEmail, 'Email address copied to clipboard');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyMessage = () => {
    const formatted = formatMessageForClipboard(CONTACT_CONFIG.recipientEmail, formData);
    onCopyText(formatted, 'Message draft copied to clipboard');
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2000);
  };

  const handleGmailDraftClick = () => {
    setDraftState('opened');
    onNotify('Gmail draft opened in a new tab.');
  };

  const handleValidatedGmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      e.preventDefault();
      setFieldErrors(errors);
      setDraftState('idle');
      return;
    }

    setFieldErrors({});
    setDraftState('opened');
    onNotify('Gmail draft opened — click Send in Gmail to deliver.');
  };

  const handleValidatedMailtoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      e.preventDefault();
      setFieldErrors(errors);
      setDraftState('idle');
      return;
    }

    setFieldErrors({});
    setDraftState('opened');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submissionState === 'sending') return;

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmissionState('idle');
      setDraftState('idle');
      return;
    }

    setFieldErrors({});
    setDraftState('idle');
    setSubmissionState('sending');
    setSubmissionMessage('Sending your message securely…');

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 20000);
      let response: Response;
      try {
        const contactApiBase = import.meta.env.VITE_CONTACT_API_URL?.trim().replace(/\\/$/, '');\n        response = await fetch(contactApiBase ? `${contactApiBase}/api/contact` : '/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
          }),
          signal: controller.signal,
        });
      } finally {
        window.clearTimeout(timeoutId);
      }

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || 'The email service could not accept your message.');
      }

      setSubmissionState('sent');
      setSubmissionMessage('Message sent successfully! Your email has been delivered to Yash’s inbox.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      onNotify('Message sent successfully.');
    } catch (error) {
      setSubmissionState('error');
      setSubmissionMessage(
        error instanceof DOMException && error.name === 'AbortError'
          ? 'The request timed out. Your message was not confirmed as sent. Please use the Gmail draft backup below.'
          : error instanceof Error
            ? error.message
            : 'Unable to send your message. Please use the Gmail draft backup below.'
      );
    }
  };

  const channels = [
    {
      id: 'contact-link-linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/yash-pandey-577106381',
      href: PERSONAL_INFO.links.linkedin,
    },
    {
      id: 'contact-link-github',
      label: 'GitHub',
      handle: 'github.com/Yash-pandey1208',
      href: PERSONAL_INFO.links.github,
    },
    {
      id: 'contact-link-leetcode',
      label: 'LeetCode',
      handle: 'leetcode.com/u/YASH_2211',
      href: PERSONAL_INFO.links.leetcode,
    },
  ];

  return (
    <section
      id="contact"
      aria-label="Contact and Collaboration"
      className="py-20 md:py-28 bg-[#0B0D11]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#E5A93B] tracking-wide">
                Get in Touch
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-[#F3F5F8] tracking-[-0.02em] leading-[1.14]"
              >
                Start a conversation
              </h2>
              <p className="text-base text-[#9AA4B4] leading-relaxed">
                Available for AI/ML initiatives, software engineering collaborations, and technical discussions.
              </p>
            </div>

            {/* Direct Email Block */}
            <div className="pt-6 border-t border-white/[0.08] space-y-4">
              <p className="font-mono text-xs text-[#8893A5]">Direct Email</p>
              <a
                id="contact-email-link"
                href={PERSONAL_INFO.links.email}
                className="block font-display text-lg sm:text-xl font-semibold text-[#F3F5F8] hover:text-[#E5A93B] transition-colors break-all"
              >
                {CONTACT_CONFIG.recipientEmail}
              </a>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  id="contact-email-gmail-btn"
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleGmailDraftClick}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-transparent hover:bg-white/[0.06] text-[#F3F5F8] border border-white/[0.14] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Gmail Draft</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#E5A93B]" />
                </a>
                <button
                  id="contact-email-copy-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-transparent hover:bg-white/[0.06] text-[#B4BCC8] hover:text-[#F3F5F8] border border-white/[0.1] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E5A93B]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-[#8893A5] leading-relaxed">
                Opens a prefilled compose draft in Gmail; click Send in Gmail to deliver your email.
              </p>
            </div>

            {/* Social Profiles List */}
            <div className="pt-6 border-t border-white/[0.08]">
              <p className="font-mono text-xs text-[#8893A5] mb-3">
                Profiles &amp; Code
              </p>
              <div className="divide-y divide-white/[0.06]">
                {channels.map((ch) => (
                  <a
                    key={ch.id}
                    id={ch.id}
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-3.5 flex items-center justify-between gap-4 text-sm transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="font-medium text-[#F3F5F8] group-hover:text-[#E5A93B] transition-colors block">
                        {ch.label}
                      </span>
                      <span className="font-mono text-xs text-[#8893A5] truncate block">
                        {ch.handle}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#8893A5] group-hover:text-[#E5A93B] transition-colors shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Gmail Compose Form */}
          <div className="lg:col-span-7">
            <div
              id="contact-form-card"
              className="p-6 sm:p-8 rounded-xl bg-[#141821] border border-white/[0.08]"
            >
              <form
                id="contact-message-form"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <div className="space-y-1 pb-4 border-b border-white/[0.08]">
                  <h3
                    id="contact-form-title"
                    className="font-display text-xl sm:text-2xl font-bold text-[#F3F5F8] tracking-tight"
                  >
                    Send a message
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8893A5]">
                    Sends your message securely to{' '}
                    <span className="font-mono text-[#B4BCC8]">
                      {CONTACT_CONFIG.recipientEmail}
                    </span>
                    .
                  </p>
                </div>

                {submissionState !== 'idle' && (
                  <div
                    id="contact-submission-status"
                    role="status"
                    aria-live="polite"
                    className={`p-4 rounded-lg border text-xs leading-relaxed ${
                      submissionState === 'sent'
                        ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200'
                        : submissionState === 'error'
                          ? 'bg-rose-950/30 border-rose-500/30 text-rose-200'
                          : 'bg-[#0B0D11]/85 border-[#E5A93B]/35 text-[#E2E6ED]'
                    }`}
                  >
                    {submissionMessage}
                    {submissionState === 'error' && (
                      <p className="mt-2 text-[#F3F5F8]">
                        Backup: use <a className="underline font-semibold" href={gmailComposeUrl} target="_blank" rel="noopener noreferrer">Open Gmail Draft</a> and click Send in Gmail.
                      </p>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-input-name"
                      className="block text-xs font-medium text-[#B4BCC8]"
                    >
                      Name <span className="text-[#E5A93B]">*</span>
                    </label>
                    <input
                      id="contact-input-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'contact-error-name' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0D11] border text-sm text-[#F3F5F8] placeholder-[#5F697A] transition-colors focus:outline-none focus:border-[#E5A93B] ${
                        fieldErrors.name ? 'border-rose-500/70' : 'border-white/[0.12]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p id="contact-error-name" className="text-xs text-rose-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-input-email"
                      className="block text-xs font-medium text-[#B4BCC8]"
                    >
                      Email <span className="text-[#E5A93B]">*</span>
                    </label>
                    <input
                      id="contact-input-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-error-email' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0D11] border text-sm text-[#F3F5F8] placeholder-[#5F697A] transition-colors focus:outline-none focus:border-[#E5A93B] ${
                        fieldErrors.email ? 'border-rose-500/70' : 'border-white/[0.12]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p id="contact-error-email" className="text-xs text-rose-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-input-subject"
                    className="block text-xs font-medium text-[#B4BCC8]"
                  >
                    Subject <span className="text-[#E5A93B]">*</span>
                  </label>
                  <input
                    id="contact-input-subject"
                    name="subject"
                    type="text"
                    list="contact-subject-options"
                    required
                    placeholder="e.g. AI/ML Opportunity or Collaboration"
                    value={formData.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={fieldErrors.subject ? 'contact-error-subject' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0D11] border text-sm text-[#F3F5F8] placeholder-[#5F697A] transition-colors focus:outline-none focus:border-[#E5A93B] ${
                      fieldErrors.subject ? 'border-rose-500/70' : 'border-white/[0.12]'
                    }`}
                  />
                  <datalist id="contact-subject-options">
                    {CONTACT_CONFIG.subjectOptions.map((option) => (
                      <option key={option} value={option} />
                    ))}
                  </datalist>
                  {fieldErrors.subject && (
                    <p id="contact-error-subject" className="text-xs text-rose-400">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-input-message"
                    className="block text-xs font-medium text-[#B4BCC8]"
                  >
                    Message <span className="text-[#E5A93B]">*</span>
                  </label>
                  <textarea
                    id="contact-input-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Share details about your project, role, or inquiry..."
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-error-message' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0D11] border text-sm text-[#F3F5F8] placeholder-[#5F697A] transition-colors resize-y focus:outline-none focus:border-[#E5A93B] ${
                      fieldErrors.message ? 'border-rose-500/70' : 'border-white/[0.12]'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p id="contact-error-message" className="text-xs text-rose-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      id="contact-submit-email-btn"
                      type="submit"
                      disabled={submissionState === 'sending'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#E5A93B] hover:bg-[#F0BA52] disabled:opacity-60 disabled:cursor-wait text-[#0B0D11] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" />
                      <span>{submissionState === 'sending' ? 'Sending…' : 'Send Message'}</span>
                    </button>

                    <a
                      id="contact-inline-mailto-link"
                      href={mailtoUrl}
                      onClick={handleValidatedMailtoClick}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md bg-transparent hover:bg-white/[0.06] text-[#F3F5F8] border border-white/[0.14] hover:border-white/[0.28] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Use Mail App</span>
                    </a>
                  </div>

                  <button
                    id="contact-copy-draft-btn"
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9AA4B4] hover:text-[#E5A93B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E5A93B]" />
                        <span>Draft copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
