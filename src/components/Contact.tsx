import React, { useState, useRef, useMemo } from 'react';
import {
  ArrowUpRight,
  Copy,
  Check,
  Send,
  Loader2,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Info,
} from 'lucide-react';
import { PERSONAL_INFO, CONTACT_CONFIG } from '../data/portfolioData';
import {
  EMAIL_REGEX,
  FormSubmitErrorKind,
  FormSubmitPayload,
  buildGmailComposeUrl,
  classifyFormSubmitResponse,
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

const SUBMIT_TIMEOUT_MS = 15000;

export const Contact: React.FC<ContactProps> = ({ onCopyText, onNotify }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // Honeypot field — real users leave this empty
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [errorKind, setErrorKind] = useState<FormSubmitErrorKind | null>(null);
  const [gmailDraftOpened, setGmailDraftOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const isSubmittingRef = useRef(false);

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
    if (field !== 'website' && fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitStatus === 'error') {
      setSubmitStatus('idle');
      setErrorMessage('');
      setErrorKind(null);
    }
  };

  const handleCopyEmail = () => {
    onCopyText(CONTACT_CONFIG.recipientEmail, 'Email address copied to clipboard');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGmailDraftClick = () => {
    setGmailDraftOpened(true);
  };

  const submitToFormSubmit = async () => {
    // Guard against duplicate clicks / concurrent submissions
    if (isSubmittingRef.current || submitStatus === 'loading') {
      return;
    }

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitStatus('idle');
      return;
    }

    // Silent honeypot exit if populated by automated bots
    if (formData.website.trim().length > 0) {
      setSubmitStatus('success');
      return;
    }

    isSubmittingRef.current = true;
    setSubmitStatus('loading');
    setErrorMessage('');
    setErrorKind(null);
    setGmailDraftOpened(false);

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

    try {
      const response = await fetch(CONTACT_CONFIG.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          _replyto: trimmedEmail,
          _subject: `[Portfolio] ${trimmedSubject} — from ${trimmedName}`,
          _template: 'table',
          _honey: '',
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const rawText = await response.text();
      let payload: FormSubmitPayload = {};

      if (contentType.includes('application/json') || rawText.trim().startsWith('{')) {
        try {
          payload = JSON.parse(rawText) as FormSubmitPayload;
        } catch {
          payload = {};
        }
      }

      const outcome = classifyFormSubmitResponse(response.ok, response.status, payload);

      if (!outcome.accepted) {
        setSubmitStatus('error');
        setErrorKind(outcome.errorKind || 'generic_failure');
        setErrorMessage(
          outcome.userMessage ||
            'Your message could not be delivered right now. You can retry below or open your draft in Gmail.'
        );
        return;
      }

      setSubmitStatus('success');
      setFieldErrors({});
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
      });
      onNotify('Message submitted via FormSubmit.');
    } catch (err: unknown) {
      setSubmitStatus('error');
      setErrorKind('generic_failure');
      if (err instanceof DOMException && err.name === 'AbortError') {
        setErrorMessage(
          'The request timed out before receiving a confirmation. Please try again or open your draft in Gmail.'
        );
      } else {
        setErrorMessage(
          'Could not connect to the email service. Please check your connection and retry, or open your draft in Gmail.'
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      isSubmittingRef.current = false;
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void submitToFormSubmit();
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

          {/* Right Column: Hardened Contact Form */}
          <div className="lg:col-span-7">
            <div
              id="contact-form-card"
              className="p-6 sm:p-8 rounded-xl bg-[#141821] border border-white/[0.08]"
            >
              {submitStatus === 'success' ? (
                <div
                  id="contact-form-success-state"
                  role="status"
                  aria-live="polite"
                  className="py-6 space-y-5"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-[#E5A93B] shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-bold text-[#F3F5F8] leading-snug">
                        Message sent successfully! 🎉
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#B4BCC8] leading-relaxed max-w-lg">
                        Thank you for reaching out. Your message has been submitted successfully, and I&apos;ll get back to you as soon as possible.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      id="contact-send-another-btn"
                      type="button"
                      onClick={() => {
                        setSubmitStatus('idle');
                        setGmailDraftOpened(false);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#E5A93B] hover:bg-[#F0BA52] text-[#0B0D11] text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Send Another Message</span>
                    </button>
                  </div>
                </div>
              ) : (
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
                      Dispatched via FormSubmit to{' '}
                      <span className="font-mono text-[#B4BCC8]">
                        {CONTACT_CONFIG.recipientEmail}
                      </span>
                      .
                    </p>
                  </div>

                  {/* Error Alert Banner */}
                  {submitStatus === 'error' && (
                    <div
                      id="contact-form-error-banner"
                      role="alert"
                      className="p-4 sm:p-5 rounded-lg bg-[#2A1417] border border-rose-500/35 text-rose-100 space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                        <div className="space-y-1.5 min-w-0">
                          <p className="text-sm font-semibold text-rose-100">
                            Message could not be sent
                          </p>
                          <p className="text-xs text-rose-200/90 leading-relaxed">
                            {errorMessage}
                          </p>
                          {errorKind === 'activation_required' && (
                            <p className="text-xs text-rose-200/80 leading-relaxed">
                              Site owner action: open{' '}
                              <span className="font-mono break-all">
                                {CONTACT_CONFIG.recipientEmail}
                              </span>{' '}
                              (check Inbox and Spam) and confirm the one-time FormSubmit activation link.
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pl-0 sm:pl-8">
                        <a
                          id="contact-error-gmail-fallback-btn"
                          href={gmailComposeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleGmailDraftClick}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#E5A93B] hover:bg-[#F0BA52] text-[#0B0D11] text-xs font-semibold transition-colors whitespace-nowrap"
                        >
                          <span>Open Gmail Draft</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>

                        <button
                          id="contact-error-retry-btn"
                          type="button"
                          onClick={() => void submitToFormSubmit()}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-[#F3F5F8] border border-white/[0.14] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Retry</span>
                        </button>
                      </div>

                      <p className="pl-0 sm:pl-8 text-[11px] text-rose-200/75 leading-relaxed">
                        Opening Gmail compose only prepares a prefilled draft with your details — your message is not sent until you click Send inside Gmail.
                      </p>
                    </div>
                  )}

                  {/* Honest feedback banner after opening Gmail compose */}
                  {gmailDraftOpened && (
                    <div
                      id="contact-gmail-draft-notice"
                      role="status"
                      aria-live="polite"
                      className="p-3.5 rounded-lg bg-[#0B0D11]/80 border border-[#E5A93B]/35 text-[#E2E6ED] flex items-start gap-2.5 text-xs leading-relaxed"
                    >
                      <Info className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                      <p>
                        Gmail compose was opened in a new tab with your name, email, subject, and message prefilled.{' '}
                        <strong className="text-[#F3F5F8] font-semibold">
                          Your email has not been sent yet
                        </strong>{' '}
                        — review the draft and click Send inside Gmail to deliver it.
                      </p>
                    </div>
                  )}

                  {/* Honeypot field hidden from assistive tech & human users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-input-website">Website</label>
                    <input
                      id="contact-input-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => handleFieldChange('website', e.target.value)}
                    />
                  </div>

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
                        disabled={submitStatus === 'loading'}
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? 'contact-error-name' : undefined}
                        className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0D11] border text-sm text-[#F3F5F8] placeholder-[#5F697A] transition-colors focus:outline-none focus:border-[#E5A93B] disabled:opacity-60 ${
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
                        disabled={submitStatus === 'loading'}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? 'contact-error-email' : undefined}
                        className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0D11] border text-sm text-[#F3F5F8] placeholder-[#5F697A] transition-colors focus:outline-none focus:border-[#E5A93B] disabled:opacity-60 ${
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
                      disabled={submitStatus === 'loading'}
                      aria-invalid={Boolean(fieldErrors.subject)}
                      aria-describedby={fieldErrors.subject ? 'contact-error-subject' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0D11] border text-sm text-[#F3F5F8] placeholder-[#5F697A] transition-colors focus:outline-none focus:border-[#E5A93B] disabled:opacity-60 ${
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
                      disabled={submitStatus === 'loading'}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? 'contact-error-message' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0D11] border text-sm text-[#F3F5F8] placeholder-[#5F697A] transition-colors resize-y focus:outline-none focus:border-[#E5A93B] disabled:opacity-60 ${
                        fieldErrors.message ? 'border-rose-500/70' : 'border-white/[0.12]'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p id="contact-error-message" className="text-xs text-rose-400">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      id="contact-submit-email-btn"
                      type="submit"
                      disabled={submitStatus === 'loading'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#E5A93B] hover:bg-[#F0BA52] text-[#0B0D11] text-sm font-semibold transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {submitStatus === 'loading' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>

                    <a
                      id="contact-inline-gmail-link"
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleGmailDraftClick}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#9AA4B4] hover:text-[#E5A93B] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open prefilled Gmail draft</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
