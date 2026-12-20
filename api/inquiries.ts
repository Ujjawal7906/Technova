import crypto from 'crypto';

interface VercelRequestLike {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelResponseLike {
  status: (code: number) => { json: (data: unknown) => void };
}

interface InquiryPayload {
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

const TARGET_INQUIRY_EMAIL =
  process.env.INQUIRY_EMAIL || 'hello.createwithujjawal@gmail.com';

function sanitizeText(value: unknown, maxLen = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function buildMailtoUrl(record: InquiryPayload): string {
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

export default async function handler(
  req: VercelRequestLike,
  res: VercelResponseLike
): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  let body: Record<string, unknown> = {};
  if (typeof req.body === 'string') {
    try {
      body = JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      res.status(400).json({ error: 'Invalid JSON request body.' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    body = req.body as Record<string, unknown>;
  }

  const fullName = sanitizeText(body.fullName, 120);
  const email = sanitizeText(body.email, 160);
  const phone = sanitizeText(body.phone, 32);
  const userCategory = sanitizeText(body.userCategory, 80) || 'Business Owner';
  const interestedIn = sanitizeText(body.interestedIn, 120) || 'General Inquiry';
  const budget = sanitizeText(body.budget, 60) || 'Not Decided Yet';
  const timeline = sanitizeText(body.timeline, 60) || 'Flexible';
  const requirements = sanitizeText(body.requirements, 2000);
  const rawMethod = sanitizeText(body.contactMethod, 20);
  const contactMethod: InquiryPayload['contactMethod'] =
    rawMethod === 'WhatsApp' || rawMethod === 'Either' ? rawMethod : 'Email';
  const consent = Boolean(body.consent);
  const source = sanitizeText(body.source, 40) || 'vercel';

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

  const record: InquiryPayload = {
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

  const emailResult = await deliverInquiryEmail(record);
  const mailtoUrl = buildMailtoUrl(record);

  if (!emailResult.sent) {
    res.status(502).json({
      id: record.id,
      createdAt: record.createdAt,
      recipientEmail: TARGET_INQUIRY_EMAIL,
      emailSent: false,
      error:
        emailResult.message ||
        'Email delivery is not configured. Please use the email link below.',
      mailtoUrl,
    });
    return;
  }

  res.status(201).json({
    id: record.id,
    createdAt: record.createdAt,
    recipientEmail: TARGET_INQUIRY_EMAIL,
    emailSent: true,
    mailtoUrl,
  });
}

async function deliverInquiryEmail(
  record: InquiryPayload
): Promise<{ sent: boolean; message?: string }> {
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!web3FormsKey) {
    return {
      sent: false,
      message: 'WEB3FORMS_ACCESS_KEY is not configured on the server.',
    };
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        access_key: web3FormsKey,
        subject: `New Technova Inquiry: ${record.interestedIn} — ${record.fullName}`,
        from_name: record.fullName,
        replyto: record.email,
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
      | { success?: boolean; message?: string }
      | null;

    if (response.ok && payload?.success) {
      return { sent: true };
    }

    return {
      sent: false,
      message: payload?.message || `Web3Forms returned ${response.status}.`,
    };
  } catch {
    return { sent: false, message: 'Could not reach Web3Forms email service.' };
  }
}
