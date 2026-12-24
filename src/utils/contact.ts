export interface ContactDraft {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface FormSubmitPayload {
  success?: boolean | string;
  message?: string;
}

export type FormSubmitErrorKind =
  | 'activation_required'
  | 'origin_blocked'
  | 'rate_limited'
  | 'generic_failure';

export interface FormSubmitOutcome {
  accepted: boolean;
  errorKind?: FormSubmitErrorKind;
  userMessage?: string;
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Builds a properly URL-encoded Gmail web compose link containing the recipient,
 * subject, sender name, sender email, and message body.
 * Note: Opening this URL creates a draft in Gmail; the user must click Send in Gmail.
 */
export function buildGmailComposeUrl(
  recipientEmail: string,
  draft: ContactDraft
): string {
  const cleanName = draft.name.trim();
  const cleanEmail = draft.email.trim();
  const cleanSubject = draft.subject.trim() || 'Portfolio Inquiry';
  const cleanMessage = draft.message.trim();

  const bodyLines = [
    `Name: ${cleanName || '[Your Name]'}`,
    `Email: ${cleanEmail || '[Your Email]'}`,
    `Subject: ${cleanSubject}`,
    '',
    'Message:',
    cleanMessage || '[Write your message here]',
  ];

  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: recipientEmail,
    su: cleanSubject,
    body: bodyLines.join('\n'),
  });

  return `https://mail.google.com/mail/?${params.toString()}`;
}

/**
 * Validates FormSubmit AJAX responses strictly so HTTP 200 responses with
 * `{ success: "false", message: "This form needs Activation..." }` are never
 * mistaken for delivered submissions. Never exposes raw API error strings.
 */
export function classifyFormSubmitResponse(
  httpOk: boolean,
  httpStatus: number,
  payload: FormSubmitPayload
): FormSubmitOutcome {
  const explicitSuccess =
    payload.success === true || payload.success === 'true';

  if (httpOk && explicitSuccess) {
    return { accepted: true };
  }

  const lower = (payload.message || '').toLowerCase();

  if (lower.includes('activat') || lower.includes('confirm')) {
    return {
      accepted: false,
      errorKind: 'activation_required',
      userMessage:
        'This contact form is waiting for one-time activation in the recipient inbox before automated forwarding can work.',
    };
  }

  if (lower.includes('web server') || lower.includes('origin')) {
    return {
      accepted: false,
      errorKind: 'origin_blocked',
      userMessage:
        'Automated delivery is only available from the live hosted website. Please open your message as a draft in Gmail instead.',
    };
  }

  if (httpStatus === 429 || lower.includes('rate') || lower.includes('limit')) {
    return {
      accepted: false,
      errorKind: 'rate_limited',
      userMessage:
        'Too many messages were submitted recently. Please wait a moment and try again, or open your draft in Gmail.',
    };
  }

  return {
    accepted: false,
    errorKind: 'generic_failure',
    userMessage:
      'Your message could not be delivered through the form service right now. You can retry below or open your draft in Gmail.',
  };
}
