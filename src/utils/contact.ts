export interface ContactDraft {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function buildDraftBody(draft: ContactDraft): string {
  const cleanName = draft.name.trim();
  const cleanEmail = draft.email.trim();
  const cleanSubject = draft.subject.trim() || 'Portfolio Inquiry';
  const cleanMessage = draft.message.trim();

  return [
    `Name: ${cleanName || '[Your Name]'}`,
    `Email: ${cleanEmail || '[Your Email]'}`,
    `Subject: ${cleanSubject}`,
    '',
    'Message:',
    cleanMessage || '[Write your message here]',
  ].join('\n');
}

/**
 * Builds a properly URL-encoded Gmail web compose link containing the recipient,
 * subject, sender name, sender email, and message body.
 * Note: Opening this URL creates a draft in Gmail; the user must click Send in Gmail.
 */
export function buildGmailComposeUrl(
  recipientEmail: string,
  draft: ContactDraft
): string {
  const cleanSubject = draft.subject.trim() || 'Portfolio Inquiry';

  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: recipientEmail,
    su: cleanSubject,
    body: buildDraftBody(draft),
  });

  return `https://mail.google.com/mail/?${params.toString()}`;
}

/**
 * Builds a mailto: URL for opening the message in the user's default mail client.
 */
export function buildMailtoUrl(
  recipientEmail: string,
  draft: ContactDraft
): string {
  const cleanSubject = draft.subject.trim() || 'Portfolio Inquiry';
  const params = new URLSearchParams({
    subject: cleanSubject,
    body: buildDraftBody(draft),
  });

  return `mailto:${recipientEmail}?${params.toString()}`;
}

/**
 * Formats the composed inquiry for copying to the clipboard.
 */
export function formatMessageForClipboard(
  recipientEmail: string,
  draft: ContactDraft
): string {
  const cleanSubject = draft.subject.trim() || 'Portfolio Inquiry';
  return [
    `To: ${recipientEmail}`,
    `Subject: ${cleanSubject}`,
    '',
    buildDraftBody(draft),
  ].join('\n');
}
