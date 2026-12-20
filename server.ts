import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

interface InquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  userCategory: string;
  interestedIn: string;
  budget: string;
  timeline: string;
  requirements: string;
  contactMethod: 'Email' | 'WhatsApp' | 'Either';
  consent: boolean;
  source: string;
  createdAt: string;
}

const DATA_DIR = path.resolve(__dirname, '.data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

function saveInquiry(record: InquiryRecord): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  let existing: InquiryRecord[] = [];
  if (fs.existsSync(INQUIRIES_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf-8'));
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

function sanitizeText(value: unknown, maxLen = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

const TARGET_INQUIRY_EMAIL =
  process.env.INQUIRY_EMAIL || 'hello.createwithujjawal@gmail.com';

function buildMailtoUrl(record: InquiryRecord): string {
  const subject = `New Technova Inquiry: ${record.interestedIn} (${record.fullName})`;
  const bodyLines = [
    `Reference ID: ${record.id}`,
    `Name: ${record.fullName}`,
    `Email: ${record.email}`,
    record.phone ? `Phone / WhatsApp: ${record.phone}` : null,
    `Category: ${record.userCategory}`,
    `Interested In: ${record.interestedIn}`,
    `Budget: ${record.budget}`,
    `Timeline: ${record.timeline}`,
    `Preferred Contact: ${record.contactMethod}`,
    '',
    'Requirements:',
    record.requirements,
  ].filter((line): line is string => line !== null);

  return `mailto:${TARGET_INQUIRY_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

async function forwardInquiryEmail(
  record: InquiryRecord,
  originHeader?: string
): Promise<{ sent: boolean; message?: string }> {
  try {
    const endpoint =
      process.env.INQUIRY_FORM_ENDPOINT ||
      `https://formsubmit.co/ajax/${encodeURIComponent(TARGET_INQUIRY_EMAIL)}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(originHeader ? { Origin: originHeader, Referer: `${originHeader}/` } : {}),
      },
      body: JSON.stringify({
        _subject: `New Technova Inquiry: ${record.interestedIn} — ${record.fullName}`,
        _template: 'table',
        _captcha: 'false',
        'Reference ID': record.id,
        'Full Name': record.fullName,
        Email: record.email,
        'Phone / WhatsApp': record.phone || 'Not provided',
        'User Category': record.userCategory,
        'Interested In': record.interestedIn,
        Budget: record.budget,
        Timeline: record.timeline,
        'Preferred Contact Method': record.contactMethod,
        Requirements: record.requirements,
        Source: record.source,
      }),
    });

    const payload = (await response.json().catch(() => null)) as
      | { success?: string | boolean; message?: string }
      | null;

    if (
      response.ok &&
      payload &&
      (payload.success === true || payload.success === 'true')
    ) {
      return { sent: true };
    }

    return {
      sent: false,
      message: payload?.message || 'Email relay requires one-time activation or is unreachable.',
    };
  } catch {
    return {
      sent: false,
      message: 'Could not reach email relay from the server.',
    };
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 32);
    const userCategory = sanitizeText(body.userCategory, 80) || 'Business Owner';
    const interestedIn = sanitizeText(body.interestedIn, 120) || 'General Inquiry';
    const budget = sanitizeText(body.budget, 60) || 'Not Decided Yet';
    const timeline = sanitizeText(body.timeline, 60) || 'Flexible';
    const requirements = sanitizeText(body.requirements, 2000);
    const rawMethod = sanitizeText(body.contactMethod, 20);
    const contactMethod: InquiryRecord['contactMethod'] =
      rawMethod === 'WhatsApp' || rawMethod === 'Either' ? rawMethod : 'Email';
    const consent = Boolean(body.consent);
    const source = sanitizeText(body.source, 40) || 'web';

    if (!fullName) {
      res.status(400).json({ error: 'Please provide your full name.' });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (phone) {
      const digitsOnly = phone.replace(/\D/g, '');
      if (digitsOnly.length < 7 || digitsOnly.length > 15 || !/^[+\d\s\-()]+$/.test(phone)) {
        res.status(400).json({ error: 'Please provide a valid phone or WhatsApp number.' });
        return;
      }
    }
    if (!requirements) {
      res.status(400).json({ error: 'Please describe your project requirements.' });
      return;
    }
    if (!consent) {
      res.status(400).json({ error: 'Please confirm that Technova may contact you.' });
      return;
    }

    const record: InquiryRecord = {
      id: `TN-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      fullName,
      email,
      phone,
      userCategory,
      interestedIn,
      budget,
      timeline,
      requirements,
      contactMethod,
      consent,
      source,
      createdAt: new Date().toISOString(),
    };

    try {
      saveInquiry(record);
    } catch {
      res.status(500).json({ error: 'Failed to store inquiry. Please try again.' });
      return;
    }

    const originHeader =
      (typeof req.headers.origin === 'string' && req.headers.origin) ||
      process.env.APP_URL ||
      undefined;
    const emailResult = await forwardInquiryEmail(record, originHeader);
    const mailtoUrl = buildMailtoUrl(record);

    res.status(201).json({
      id: record.id,
      createdAt: record.createdAt,
      recipientEmail: TARGET_INQUIRY_EMAIL,
      emailSent: emailResult.sent,
      emailMessage: emailResult.message,
      mailtoUrl,
    });
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Technova server running on http://localhost:${PORT}`);
  });
}

startServer();
