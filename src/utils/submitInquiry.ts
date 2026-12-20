import { SITE_CONTACT } from '../data/siteData';

const FORM_SUBMIT_TIMEOUT_MS = 10_000;

export interface InquirySubmissionInput {
  fullName: string;
  email: string;
  phone?: string;
  userCategory: string;
  interestedIn: string;
  budget: string;
  timeline: string;
  requirements: string;
  contactMethod: 'Email' | 'WhatsApp' | 'Either';
  consent: boolean;
  source: string;
}

export interface InquirySubmissionResult {
  id: string;
  emailSent: boolean;
  mailtoUrl: string;
}

export class InquirySubmissionError extends Error {
  mailtoUrl: string;

  constructor(message: string, mailtoUrl: string) {
    super(message);
    this.name = 'InquirySubmissionError';
    this.mailtoUrl = mailtoUrl;
  }
}

function generateReferenceId(): string {
  const bytes = new Uint8Array(3);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  return `TN-${hex}`;
}

function buildMailtoUrl(id: string, input: InquirySubmissionInput): string {
  const subject = `New Technova Inquiry: ${input.interestedIn} (${input.fullName})`;
  const bodyLines = [
    `Reference ID: ${id}`,
    `Name: ${input.fullName}`,
    `Email: ${input.email}`,
    input.phone ? `Phone / WhatsApp: ${input.phone}` : null,
    `Category: ${input.userCategory}`,
    `Interested In: ${input.interestedIn}`,
    `Budget: ${input.budget}`,
    `Timeline: ${input.timeline}`,
    `Preferred Contact: ${input.contactMethod}`,
    '',
    'Requirements:',
    input.requirements,
  ].filter((line): line is string => line !== null);

  return `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

/**
 * Submits a project inquiry directly from the browser to FormSubmit.co
 * so requests originate from the user's browser rather than a serverless IP.
 */
export async function submitInquiry(
  input: InquirySubmissionInput
): Promise<InquirySubmissionResult> {
  const id = generateReferenceId();
  const mailtoUrl = buildMailtoUrl(id, input);
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(SITE_CONTACT.email)}`;
  const controller = new AbortController();
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    FORM_SUBMIT_TIMEOUT_MS
  );

  let response: Response;
  let payload: { success?: string | boolean; message?: string } | null = null;

  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `New Technova Inquiry: ${input.interestedIn} — ${input.fullName}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: input.email,
        'Reference ID': id,
        'Full Name': input.fullName,
        Email: input.email,
        'Phone / WhatsApp': input.phone || 'Not provided',
        'User Category': input.userCategory,
        'Interested In': input.interestedIn,
        Budget: input.budget,
        Timeline: input.timeline,
        'Preferred Contact Method': input.contactMethod,
        Requirements: input.requirements,
        Source: input.source,
      }),
      signal: controller.signal,
    });

    try {
      payload = (await response.json()) as
        | { success?: string | boolean; message?: string }
        | null;
    } catch (error) {
      if (controller.signal.aborted) throw error;
    }
  } catch {
    const message = controller.signal.aborted
      ? 'The email service did not confirm delivery within 10 seconds. Please use the email link below instead of waiting.'
      : 'Could not reach the email service. Please use the email link below.';
    throw new InquirySubmissionError(message, mailtoUrl);
  } finally {
    window.clearTimeout(timeoutId);
  }

  const isSuccess =
    response.ok &&
    payload !== null &&
    (payload.success === true || payload.success === 'true');

  if (!isSuccess) {
    throw new InquirySubmissionError(
      payload?.message ||
        `FormSubmit returned ${response.status}. Please try again or use the email link below.`,
      mailtoUrl
    );
  }

  return {
    id,
    emailSent: true,
    mailtoUrl,
  };
}
