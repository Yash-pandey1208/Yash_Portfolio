type ApiRequest = { method?: string; body?: Record<string, unknown> };
type ApiResponse = {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => ApiResponse;
  json: (body: Record<string, unknown>) => void;
};

const EMAIL_RE = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;
const MAX_MESSAGE_LENGTH = 6000;

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL || 'yashpandey2211@gmail.com';

  if (!apiKey) {
    console.error('Contact API is missing RESEND_API_KEY.');
    return res.status(503).json({
      error: 'The portfolio email service is not configured yet. Please use the Gmail draft backup.',
    });
  }

  const { name, email, subject, message } = req.body ?? {};
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';

  if (
    cleanName.length < 2 ||
    cleanName.length > 100 ||
    !EMAIL_RE.test(cleanEmail) ||
    cleanEmail.length > 254 ||
    cleanSubject.length < 3 ||
    cleanSubject.length > 180 ||
    cleanMessage.length < 10 ||
    cleanMessage.length > MAX_MESSAGE_LENGTH
  ) {
    return res.status(400).json({ error: 'Please check your name, email, subject, and message, then try again.' });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Yash Portfolio <onboarding@resend.dev>',
        to: [recipient],
        reply_to: cleanEmail,
        subject: `Portfolio contact: ${cleanSubject}`,
        text: [
          `Name: ${cleanName}`,
          `Email: ${cleanEmail}`,
          `Subject: ${cleanSubject}`,
          '',
          'Message:',
          cleanMessage,
        ].join('\\n'),
      }),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('Resend rejected contact email:', response.status, result);
      return res.status(502).json({
        error: 'The email provider rejected the message. Please use the Gmail draft backup.',
      });
    }

    return res.status(200).json({ ok: true, id: result.id });
  } catch (error) {
    console.error('Contact email provider request failed:', error);
    return res.status(502).json({
      error: 'The email provider could not be reached. Please use the Gmail draft backup.',
    });
  }
}
