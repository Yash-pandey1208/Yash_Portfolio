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
    if (draftState !== 'idle') {
      setDraftState('idle');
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setDraftState('idle');
      return;
    }

    setFieldErrors({});
    setDraftState('ready');
    onNotify('Your message draft is ready to open in Gmail.');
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
      className="py-20 md:py-28 bg-[#F0EBE1]/60"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-xs tracking-wide text-[#B85A3A]">
                05 · Correspondence
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl sm:text-[40px] font-semibold text-[#1C1B19] tracking-[-0.025em] leading-[1.12]"
              >
                Start a conversation
              </h2>
              <p className="text-[15.5px] text-[#4A4640] leading-relaxed max-w-[44ch]">
                Open to AI/ML roles, software engineering collaborations, and focused technical discussions.
              </p>
            </div>

            {/* Direct Email Block */}
            <div className="pt-6 border-t border-[#DDD5C7] space-y-4">
              <p className="font-mono text-xs text-[#686259]">Direct Email</p>
              <a
                id="contact-email-link"
                href={PERSONAL_INFO.links.email}
                className="block font-display text-xl font-medium text-[#1C1B19] hover:text-[#1E4332] transition-colors break-all"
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#FFFFFF] hover:bg-[#EAE4D8] text-[#1C1B19] border border-[#D8D0C2] text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Gmail Draft</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1E4332]" />
                </a>
                <button
                  id="contact-email-copy-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#FFFFFF] hover:bg-[#EAE4D8] text-[#4A4640] hover:text-[#1C1B19] border border-[#E4DDD1] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1E4332]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#B85A3A]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-[#686259] leading-relaxed max-w-[46ch]">
                Opens a prefilled compose draft in Gmail; hit Send in Gmail to deliver your email.
              </p>
            </div>

            {/* Social Profiles List */}
            <div className="pt-6 border-t border-[#DDD5C7]">
              <p className="font-mono text-xs text-[#686259] mb-3">
                Profiles &amp; Code
              </p>
              <div className="divide-y divide-[#DDD5C7]">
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
                      <span className="font-medium text-[#1C1B19] group-hover:text-[#1E4332] transition-colors block">
                        {ch.label}
                      </span>
                      <span className="font-mono text-xs text-[#686259] truncate block">
                        {ch.handle}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#686259] group-hover:text-[#1E4332] transition-colors shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Elevated White Compose Form */}
          <div className="lg:col-span-7">
            <div
              id="contact-form-card"
              className="p-6 sm:p-8 rounded-xl bg-[#FFFFFF] border border-[#E4DDD1]"
            >
              <form
                id="contact-message-form"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <div className="space-y-1.5 pb-4 border-b border-[#EDE7DC]">
                  <h3
                    id="contact-form-title"
                    className="font-display text-2xl font-semibold text-[#1C1B19] tracking-[-0.015em]"
                  >
                    Send a message
                  </h3>
                  <p className="text-sm text-[#686259]">
                    Prepares a draft addressed to{' '}
                    <span className="font-mono text-[#1C1B19]">
                      {CONTACT_CONFIG.recipientEmail}
                    </span>
                    .
                  </p>
                </div>

                {draftState !== 'idle' && (
                  <div
                    id="contact-gmail-draft-notice"
                    role="status"
                    aria-live="polite"
                    className="p-4 rounded-lg bg-[#EDF2EE] border border-[#C6D6C9] text-[#1C1B19] space-y-3 text-xs leading-relaxed"
                  >
                    <div className="flex items-start gap-2.5">
                      <Info className="w-4 h-4 text-[#1E4332] shrink-0 mt-0.5" />
                      <p>
                        {draftState === 'opened' ? (
                          <>
                            Gmail compose was opened in a new tab with your details prefilled.{' '}
                            <strong className="font-semibold">
                              Review the draft and click Send inside Gmail to deliver it.
                            </strong>
                          </>
                        ) : (
                          <>
                            Your message is ready.{' '}
                            <strong className="font-semibold">
                              Click below to open the prefilled draft in Gmail
                            </strong>{' '}
                            and hit Send to deliver it.
                          </>
                        )}
                      </p>
                    </div>
                    {draftState === 'ready' && (
                      <div className="pl-6">
                        <a
                          href={gmailComposeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleGmailDraftClick}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1E4332] hover:bg-[#163325] text-[#FFFFFF] text-xs font-medium transition-colors whitespace-nowrap"
                        >
                          <span>Open Gmail Draft</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-input-name"
                      className="block text-xs font-medium text-[#4A4640]"
                    >
                      Name <span className="text-[#B85A3A]">*</span>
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
                      className={`w-full px-3.5 py-2.5 rounded-md bg-[#FAF8F4] border text-sm text-[#1C1B19] placeholder-[#948D82] transition-colors focus:outline-none focus:border-[#1E4332] ${
                        fieldErrors.name ? 'border-[#B83A3A]' : 'border-[#DDD5C7]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p id="contact-error-name" className="text-xs text-[#A33333]">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-input-email"
                      className="block text-xs font-medium text-[#4A4640]"
                    >
                      Email <span className="text-[#B85A3A]">*</span>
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
                      className={`w-full px-3.5 py-2.5 rounded-md bg-[#FAF8F4] border text-sm text-[#1C1B19] placeholder-[#948D82] transition-colors focus:outline-none focus:border-[#1E4332] ${
                        fieldErrors.email ? 'border-[#B83A3A]' : 'border-[#DDD5C7]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p id="contact-error-email" className="text-xs text-[#A33333]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-input-subject"
                    className="block text-xs font-medium text-[#4A4640]"
                  >
                    Subject <span className="text-[#B85A3A]">*</span>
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
                    className={`w-full px-3.5 py-2.5 rounded-md bg-[#FAF8F4] border text-sm text-[#1C1B19] placeholder-[#948D82] transition-colors focus:outline-none focus:border-[#1E4332] ${
                      fieldErrors.subject ? 'border-[#B83A3A]' : 'border-[#DDD5C7]'
                    }`}
                  />
                  <datalist id="contact-subject-options">
                    {CONTACT_CONFIG.subjectOptions.map((option) => (
                      <option key={option} value={option} />
                    ))}
                  </datalist>
                  {fieldErrors.subject && (
                    <p id="contact-error-subject" className="text-xs text-[#A33333]">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-input-message"
                    className="block text-xs font-medium text-[#4A4640]"
                  >
                    Message <span className="text-[#B85A3A]">*</span>
                  </label>
                  <textarea
                    id="contact-input-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Share a note about your project, role, or inquiry..."
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-error-message' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded-md bg-[#FAF8F4] border text-sm text-[#1C1B19] placeholder-[#948D82] transition-colors resize-y focus:outline-none focus:border-[#1E4332] ${
                      fieldErrors.message ? 'border-[#B83A3A]' : 'border-[#DDD5C7]'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p id="contact-error-message" className="text-xs text-[#A33333]">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      id="contact-submit-email-btn"
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleValidatedGmailClick}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#1E4332] hover:bg-[#163325] text-[#FFFFFF] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Gmail</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <a
                      id="contact-inline-mailto-link"
                      href={mailtoUrl}
                      onClick={handleValidatedMailtoClick}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md bg-[#FFFFFF] hover:bg-[#F0EBE1] text-[#1C1B19] border border-[#D8D0C2] hover:border-[#B9B0A0] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Use Mail App</span>
                    </a>
                  </div>

                  <button
                    id="contact-copy-draft-btn"
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#686259] hover:text-[#1E4332] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1E4332]" />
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
