import cors from 'cors';
import express from 'express';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const RESEND_API_KEY = (process.env.RESEND_API_KEY || '').trim();
const CONTACT_TO_EMAIL = (process.env.CONTACT_TO_EMAIL || 'arjuna00am@gmail.com').trim();
const CONTACT_FROM_EMAIL = (process.env.CONTACT_FROM_EMAIL || '').trim();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const requestLog = new Map();

const ALLOWED_SERVICES = new Set([
  'Website Development',
  'Application Development',
  'AI & Business Automation',
  'UI/UX Design',
  'Digital Marketing',
  'SEO Services',
  'Graphic Design & Branding',
  'Other',
]);

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || ALLOWED_ORIGINS.length === 0) {
        return callback(null, true);
      }
      const normalized = origin.replace(/\/+$/, '');
      if (ALLOWED_ORIGINS.includes(normalized)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);

app.use(express.json({ limit: '16kb' }));

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

function escapeText(value, maxLength) {
  return String(value ?? '').trim().slice(0, maxLength);
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'arjuna-00am-backend',
    emailConfigured: Boolean(RESEND_API_KEY && CONTACT_FROM_EMAIL && CONTACT_TO_EMAIL),
  });
});

app.post('/api/contact', async (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many requests. Please wait a few minutes before trying again.',
    });
  }

  const fullName = escapeText(req.body?.fullName, 120);
  const email = escapeText(req.body?.email, 160);
  const phone = escapeText(req.body?.phone, 40);
  const company = escapeText(req.body?.company, 140);
  const service = escapeText(req.body?.service, 80);
  const budget = escapeText(req.body?.budget || 'Not decided yet', 60);
  const details = escapeText(req.body?.details, 4000);

  if (!fullName) {
    return res.status(400).json({ ok: false, error: 'Full name is required.' });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ ok: false, error: 'A valid email address is required.' });
  }
  if (!ALLOWED_SERVICES.has(service)) {
    return res.status(400).json({ ok: false, error: 'Please select a valid service.' });
  }
  if (details.length < 15) {
    return res.status(400).json({ ok: false, error: 'Project details must be at least 15 characters.' });
  }

  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    return res.status(503).json({
      ok: false,
      error:
        'Email delivery is not configured on the server yet. Set RESEND_API_KEY, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL.',
    });
  }

  const textBody = [
    `Name: ${fullName}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    company ? `Company / Business: ${company}` : null,
    `Service Required: ${service}`,
    `Estimated Budget: ${budget}`,
    '',
    'Project Details:',
    details,
  ]
    .filter((line) => line !== null)
    .join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `New Project Enquiry — ${service} (${fullName})`,
        text: textBody,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Resend API error:', response.status, errorText);
      return res.status(502).json({
        ok: false,
        error: 'Unable to send enquiry right now. Please try WhatsApp or direct email.',
      });
    }

    return res.status(200).json({ ok: true, message: 'Enquiry sent.' });
  } catch (err) {
    console.error('Contact send failed:', err);
    return res.status(500).json({
      ok: false,
      error: 'Server error while sending enquiry. Please try again later.',
    });
  }
});

app.use((err, _req, res, _next) => {
  if (err?.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ ok: false, error: 'Origin not allowed.' });
  }
  return res.status(400).json({ ok: false, error: 'Invalid request.' });
});

app.listen(PORT, () => {
  console.log(`ARJUNA 00AM backend listening on port ${PORT}`);
});
