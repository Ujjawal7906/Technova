import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, X } from 'lucide-react';
import { SITE_CONTACT } from '../data/siteData';

interface InquiryModalProps {
  isOpen: boolean;
  topic: string;
  onClose: () => void;
}

export function InquiryModal({ isOpen, topic, onClose }: InquiryModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState<'Business Solutions' | 'Student Career Solutions'>(
    'Business Solutions'
  );
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [mailtoFallback, setMailtoFallback] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStatus('idle');
    setErrorMessage('');
    if (
      topic.toLowerCase().includes('student') ||
      topic.toLowerCase().includes('portfolio') ||
      topic.toLowerCase().includes('resume') ||
      topic.toLowerCase().includes('linkedin') ||
      topic.toLowerCase().includes('mini project') ||
      topic.toLowerCase().includes('final year') ||
      topic.toLowerCase().includes('career')
    ) {
      setTrack('Student Career Solutions');
    } else {
      setTrack('Business Solutions');
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, topic, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedDetails = details.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setStatus('error');
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!emailRegex.test(trimmedEmail)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!trimmedDetails) {
      setStatus('error');
      setErrorMessage('Please share a brief description of your project goals.');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          fullName: trimmedName,
          email: trimmedEmail,
          userCategory: track === 'Student Career Solutions' ? 'Student' : 'Business Owner',
          interestedIn: topic || track,
          budget: 'Not Decided Yet',
          timeline: 'Flexible',
          requirements: trimmedDetails,
          contactMethod: 'Email',
          consent: true,
          source: 'modal',
        }),
      });

      if (!response.ok) {
        const errData = (await response.json().catch(() => null)) as {
          error?: string;
          mailtoUrl?: string;
        } | null;
        setMailtoFallback(errData?.mailtoUrl ?? null);
        throw new Error(errData?.error || 'Could not submit inquiry.');
      }

      const data = (await response.json()) as {
        emailSent?: boolean;
        mailtoUrl?: string;
      };
      setEmailSent(Boolean(data.emailSent));
      setMailtoFallback(data.mailtoUrl ?? null);
      setStatus('success');
      setFullName('');
      setEmail('');
      setDetails('');
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to send your inquiry right now. Please try again.'
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/55 backdrop-blur-[2px] flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant rounded-xl max-w-lg w-full p-gutter-lg sm:p-gutter-xl shadow-xl flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div>
            <h3 id="inquiry-modal-title" className="font-headline text-headline-sm text-light-on-surface">
              Start Your Project
            </h3>
            <p className="font-body text-body-sm text-light-primary mt-0.5">{topic}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
          <div>
            <label htmlFor="modal-name" className="block font-label text-label-md text-light-on-surface mb-1">
              Full Name
            </label>
            <input
              id="modal-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md"
            />
          </div>

          <div>
            <label htmlFor="modal-email" className="block font-label text-label-md text-light-on-surface mb-1">
              Email Address
            </label>
            <input
              id="modal-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md"
            />
          </div>

          <div>
            <label htmlFor="modal-track" className="block font-label text-label-md text-light-on-surface mb-1">
              I am looking for
            </label>
            <select
              id="modal-track"
              value={track}
              onChange={(e) =>
                setTrack(e.target.value as 'Business Solutions' | 'Student Career Solutions')
              }
              className="w-full rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md"
            >
              <option value="Business Solutions">Business Digital Solutions</option>
              <option value="Student Career Solutions">Student Career Solutions</option>
            </select>
          </div>

          <div>
            <label htmlFor="modal-details" className="block font-label text-label-md text-light-on-surface mb-1">
              Project Details
            </label>
            <textarea
              id="modal-details"
              rows={3}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Tell us briefly about your goals and timeline..."
              className="w-full rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md resize-y"
            />
          </div>

          {status === 'success' && (
            <div
              className="p-gutter-md rounded-md bg-light-secondary-tint border border-light-secondary/30 text-light-secondary flex items-start gap-gutter-sm"
              role="status"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1.5">
                <p className="font-body text-body-sm">
                  {emailSent
                    ? `Thank you! Your inquiry was sent to ${SITE_CONTACT.email}.`
                    : `Thank you! Your inquiry has been received for ${SITE_CONTACT.email}.`}
                </p>
                {mailtoFallback && (
                  <a
                    href={mailtoFallback}
                    className="self-start inline-flex items-center gap-1.5 font-label text-label-sm underline underline-offset-2 hover:opacity-80"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open in Email app</span>
                  </a>
                )}
              </div>
            </div>
          )}

          {status === 'error' && errorMessage && (
            <div
              className="p-gutter-md rounded-md bg-light-error-container border border-light-error/30 text-light-on-error-container flex items-start gap-gutter-sm"
              role="alert"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-light-error" />
              <div className="flex flex-col gap-1.5">
                <p className="font-body text-body-sm">{errorMessage}</p>
                {mailtoFallback && (
                  <a
                    href={mailtoFallback}
                    className="self-start inline-flex items-center gap-1.5 font-label text-label-sm underline underline-offset-2 hover:opacity-80"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send directly via Email app</span>
                  </a>
                )}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full py-3 px-gutter-lg rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
          >
            {status === 'submitting' ? 'Sending Inquiry...' : 'Send Inquiry'}
          </button>
        </form>
      </div>
    </div>
  );
}
