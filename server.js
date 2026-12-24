import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const PORT = Number(process.env.PORT || 10000);
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'yashpandey2211@gmail.com';
const FRONTEND_URL = process.env.FRONTEND_URL || '';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');

app.use(express.json({ limit: '20kb' }));

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && (!FRONTEND_URL || origin === FRONTEND_URL)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.get('/health', (_req, res) => res.json({ ok: true, service: 'portfolio-contact-api-and-site' }));

app.post('/api/contact', async (req, res) => {
  if (!RESEND_API_KEY) {
    console.error('Missing RESEND_API_KEY environment variable');
    return res.status(503).json({ error: 'Email service is not configured. Please use the direct email backup.' });
  }

  const { name, email, subject, message } = req.body || {};
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';
  const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;

  if (cleanName.length < 2 || cleanName.length > 100 ||
      !emailPattern.test(cleanEmail) || cleanEmail.length > 254 ||
      cleanSubject.length < 3 || cleanSubject.length > 180 ||
      cleanMessage.length < 10 || cleanMessage.length > 6000) {
    return res.status(400).json({ error: 'Please check your name, email, subject, and message, then try again.' });
  }

  try {
    const providerResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Yash Portfolio <onboarding@resend.dev>',
        to: [CONTACT_TO_EMAIL],
        reply_to: cleanEmail,
        subject: `Portfolio contact: ${cleanSubject}`,
        text: `Name: ${cleanName}\\nEmail: ${cleanEmail}\\nSubject: ${cleanSubject}\\n\\nMessage:\\n${cleanMessage}`,
      }),
    });

    const providerResult = await providerResponse.json().catch(() => ({}));
    if (!providerResponse.ok) {
      console.error('Resend API error:', providerResponse.status, providerResult);
      return res.status(502).json({ error: 'Email provider rejected the message. Please use the direct email backup.' });
    }
    return res.status(200).json({ ok: true, id: providerResult.id });
  } catch (error) {
    console.error('Failed to contact Resend:', error);
    return res.status(502).json({ error: 'Email provider could not be reached. Please use the direct email backup.' });
  }
});

// Serve the Vite-built portfolio from the same Render Web Service.
app.use(express.static(DIST_DIR, { index: false, maxAge: '1h' }));
app.get('*', (_req, res) => {
  res.sendFile(path.join(DIST_DIR, 'index.html'), (error) => {
    if (error) res.status(503).send('Portfolio build not found. Set Render Build Command to: npm install && npm run build');
  });
});

app.listen(PORT, '0.0.0.0', () => console.log(`Portfolio site and contact API listening on port ${PORT}`));
