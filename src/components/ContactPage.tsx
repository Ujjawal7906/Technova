import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Facebook,
  FileCheck2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  MessagesSquare,
  Rocket,
  Send,
} from 'lucide-react';
import {
  CONTACT_PROCESS_STEPS,
  INQUIRY_SERVICE_OPTIONS,
  MAILTO_URL,
  SITE_CONTACT,
  WHATSAPP_URL,
  type ProcessStep,
} from '../data/siteData';

interface FieldErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  requirements?: string;
  consent?: string;
}

function renderStepIcon(icon: ProcessStep['icon']) {
  const cls = 'w-5 h-5';
  switch (icon) {
    case 'send':
      return <Send className={cls} />;
    case 'messages-square':
      return <MessagesSquare className={cls} />;
    case 'file-check-2':
      return <FileCheck2 className={cls} />;
    default:
      return <Rocket className={cls} />;
  }
}

export function ContactPage() {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [userCategory, setUserCategory] = useState('Business Owner');
  const [interestedIn, setInterestedIn] = useState(INQUIRY_SERVICE_OPTIONS.business[0]);
  const [budget, setBudget] = useState('Not Decided Yet');
  const [timeline, setTimeline] = useState('As Soon As Possible');
  const [requirements, setRequirements] = useState('');
  const [contactMethod, setContactMethod] = useState<'Email' | 'WhatsApp' | 'Either'>('Email');
  const [consent, setConsent] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState<boolean>(false);
  const [mailtoFallback, setMailtoFallback] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const serviceOptions =
    userCategory === 'Student'
      ? INQUIRY_SERVICE_OPTIONS.student
      : INQUIRY_SERVICE_OPTIONS.business;

  const focusForm = () => {
    const el = document.getElementById('inquiry-form-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => nameInputRef.current?.focus(), 200);
  };

  const handleCategoryChange = (nextCategory: string) => {
    setUserCategory(nextCategory);
    const nextOptions =
      nextCategory === 'Student'
        ? INQUIRY_SERVICE_OPTIONS.student
        : INQUIRY_SERVICE_OPTIONS.business;
    if (!nextOptions.includes(interestedIn)) {
      setInterestedIn(nextOptions[0]);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONTACT.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts; mailto link remains active.
    }
  };

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (phone.trim()) {
      const digitsOnly = phone.replace(/\D/g, '');
      if (digitsOnly.length < 7 || digitsOnly.length > 15 || !/^[+\d\s\-()]+$/.test(phone.trim())) {
        nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
      }
    }

    if (!requirements.trim()) {
      nextErrors.requirements = 'Please describe your project or requirements.';
    }

    if (!consent) {
      nextErrors.consent = 'Please confirm that Technova may contact you regarding this inquiry.';
    }

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setSubmitError('');
    setReferenceId(null);

    if (!validate()) {
      setStatus('idle');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          userCategory,
          interestedIn,
          budget,
          timeline,
          requirements: requirements.trim(),
          contactMethod,
          consent,
          source: 'contact-page',
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
          mailtoUrl?: string;
        } | null;
        setMailtoFallback(data?.mailtoUrl ?? null);
        throw new Error(data?.error || `Server returned ${response.status}`);
      }

      const data = (await response.json()) as {
        id?: string;
        emailSent?: boolean;
        mailtoUrl?: string;
      };
      setReferenceId(data.id ?? null);
      setEmailSent(Boolean(data.emailSent));
      setMailtoFallback(data.mailtoUrl ?? null);
      setStatus('success');
      setFullName('');
      setEmail('');
      setPhone('');
      setUserCategory('Business Owner');
      setInterestedIn(INQUIRY_SERVICE_OPTIONS.business[0]);
      setBudget('Not Decided Yet');
      setTimeline('As Soon As Possible');
      setRequirements('');
      setContactMethod('Email');
      setConsent(false);
      setFieldErrors({});
    } catch (err) {
      setStatus('error');
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'We could not send your inquiry right now. Please try again or reach out directly via email or WhatsApp.'
      );
    }
  };

  return (
    <main className="flex-1">
      {/* SECTION 1: CONTACT INFORMATION & INQUIRY FORM */}
      <section
        id="inquiry-form-section"
        className="bg-light-surface-container-low py-section-md lg:py-section-lg border-b border-light-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* LEFT COLUMN: CONTACT INFORMATION */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                Let&apos;s Start a Conversation
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Choose the best way to reach us. Whether you are a business looking for digital
                solutions or a student building your professional identity, we&apos;re here to help.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <article className="bg-light-surface border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm hover:border-light-primary hover:shadow-md transition-[border-color,box-shadow] duration-200 ease-card-hover flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-md">
                  <div className="w-11 h-11 rounded-lg bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-label text-label-sm text-light-primary">Email Us</span>
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">Email Support</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Send us your requirements and project details.
                </p>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-mono-sm text-light-primary">{SITE_CONTACT.email}</p>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-light-secondary" />
                        <span className="text-light-secondary">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="pt-gutter-xs">
                  <a
                    href={MAILTO_URL}
                    className="inline-flex items-center justify-center sm:justify-start gap-gutter-xs w-full sm:w-auto px-gutter-md py-2.5 sm:py-2 rounded bg-light-primary-tint text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Send an Email</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </article>

              <article className="bg-light-surface border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm hover:border-light-secondary hover:shadow-md transition-[border-color,box-shadow] duration-200 ease-card-hover flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-md">
                  <div className="w-11 h-11 rounded-lg bg-light-secondary-tint text-light-secondary flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-label text-label-sm text-light-secondary">WhatsApp</span>
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">Chat With Us</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Have a quick question? Connect with us directly on WhatsApp.
                </p>
                <p className="font-mono text-mono-sm text-light-secondary tabular-nums">
                  {SITE_CONTACT.phoneDisplay}
                </p>
                <div className="pt-gutter-xs">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center sm:justify-start gap-gutter-xs w-full sm:w-auto px-gutter-md py-2.5 sm:py-2 rounded bg-light-secondary-tint text-light-secondary font-label text-label-md hover:bg-light-secondary hover:text-light-on-secondary transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </article>

              <article className="bg-light-surface border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm hover:border-light-primary hover:shadow-md transition-[border-color,box-shadow] duration-200 ease-card-hover flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-md">
                  <div className="w-11 h-11 rounded-lg bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-label text-label-sm text-light-primary">
                    Business Inquiries
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Project Consultation
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
                  Discuss your requirements, goals, and project expectations with our team.
                </p>
                <div className="pt-gutter-xs">
                  <button
                    type="button"
                    onClick={focusForm}
                    className="inline-flex items-center justify-center sm:justify-start gap-gutter-xs w-full sm:w-auto px-gutter-md py-2.5 sm:py-2 rounded bg-light-primary-tint text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface">
                Follow &amp; Connect
              </span>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-gutter-sm">
                {[
                  { label: 'Instagram', icon: Instagram },
                  { label: 'LinkedIn', icon: Linkedin },
                  { label: 'Facebook', icon: Facebook },
                  { label: 'GitHub', icon: Github },
                ].map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={focusForm}
                    className="inline-flex items-center justify-center gap-gutter-xs px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary hover:border-light-primary font-label text-label-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: PROJECT INQUIRY FORM */}
          <div className="lg:col-span-7">
            <div className="bg-light-surface border border-light-outline-variant rounded-xl p-gutter-lg sm:p-gutter-xl shadow-md">
              <div className="border-b border-light-outline-variant pb-gutter-md mb-gutter-lg">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Tell Us About Your Project
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Share a few details so we can understand your requirements.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block font-label text-label-md text-light-on-surface mb-1"
                    >
                      Full Name <span className="text-light-error" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="inq-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? 'err-name' : undefined}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md"
                    />
                    {fieldErrors.fullName && (
                      <p id="err-name" className="mt-1 font-body text-body-sm text-light-error">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block font-label text-label-md text-light-on-surface mb-1"
                    >
                      Email Address <span className="text-light-error" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="inq-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'err-email' : undefined}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md"
                    />
                    {fieldErrors.email && (
                      <p id="err-email" className="mt-1 font-body text-body-sm text-light-error">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block font-label text-label-md text-light-on-surface mb-1"
                    >
                      Phone / WhatsApp{' '}
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="inq-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? 'err-phone' : undefined}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md tabular-nums"
                    />
                    {fieldErrors.phone && (
                      <p id="err-phone" className="mt-1 font-body text-body-sm text-light-error">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inq-category"
                      className="block font-label text-label-md text-light-on-surface mb-1"
                    >
                      I Am A <span className="text-light-error" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="inq-category"
                      name="userCategory"
                      required
                      value={userCategory}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md"
                    >
                      <option value="Business Owner">Business Owner</option>
                      <option value="Startup / Entrepreneur">Startup / Entrepreneur</option>
                      <option value="Student">Student</option>
                      <option value="Freelancer">Freelancer</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-service"
                    className="block font-label text-label-md text-light-on-surface mb-1"
                  >
                    I&apos;m Interested In{' '}
                    <span className="text-light-error" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="inq-service"
                    name="interestedIn"
                    required
                    value={interestedIn}
                    onChange={(e) => setInterestedIn(e.target.value)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <label
                      htmlFor="inq-budget"
                      className="block font-label text-label-md text-light-on-surface mb-1"
                    >
                      Project Budget
                    </label>
                    <select
                      id="inq-budget"
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md"
                    >
                      <option value="Not Decided Yet">Not Decided Yet</option>
                      <option value="Under ₹2,000">Under ₹2,000</option>
                      <option value="₹2,000 – ₹5,000">₹2,000 – ₹5,000</option>
                      <option value="₹5,000 – ₹10,000">₹5,000 – ₹10,000</option>
                      <option value="₹10,000 – ₹25,000">₹10,000 – ₹25,000</option>
                      <option value="₹25,000+">₹25,000+</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-timeline"
                      className="block font-label text-label-md text-light-on-surface mb-1"
                    >
                      Project Timeline
                    </label>
                    <select
                      id="inq-timeline"
                      name="timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md"
                    >
                      <option value="As Soon As Possible">As Soon As Possible</option>
                      <option value="Within 1–2 Weeks">Within 1–2 Weeks</option>
                      <option value="Within 1 Month">Within 1 Month</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-details"
                    className="block font-label text-label-md text-light-on-surface mb-1"
                  >
                    Tell Us More About Your Requirements{' '}
                    <span className="text-light-error" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="inq-details"
                    name="requirements"
                    rows={4}
                    required
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Describe your project, goals, requirements, or the support you're looking for..."
                    aria-invalid={Boolean(fieldErrors.requirements)}
                    aria-describedby={fieldErrors.requirements ? 'err-details' : undefined}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-body-md resize-y"
                  />
                  {fieldErrors.requirements && (
                    <p id="err-details" className="mt-1 font-body text-body-sm text-light-error">
                      {fieldErrors.requirements}
                    </p>
                  )}
                </div>

                <fieldset>
                  <legend className="block font-label text-label-md text-light-on-surface mb-2">
                    Preferred Contact Method
                  </legend>
                  <div className="grid grid-cols-3 gap-gutter-sm">
                    {(['Email', 'WhatsApp', 'Either'] as const).map((method) => (
                      <label
                        key={method}
                        className={`flex items-center gap-gutter-xs px-3 py-2.5 rounded-md border cursor-pointer transition-colors duration-150 ${
                          contactMethod === method
                            ? 'border-light-primary bg-light-primary-tint'
                            : 'border-light-outline-variant bg-light-surface-container-low hover:border-light-primary/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="contactMethod"
                          value={method}
                          checked={contactMethod === method}
                          onChange={() => setContactMethod(method)}
                          className="text-light-primary focus:ring-light-primary"
                        />
                        <span className="font-label text-label-sm sm:text-label-md text-light-on-surface">
                          {method}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label className="flex items-start gap-gutter-sm cursor-pointer">
                    <input
                      id="inq-consent"
                      name="consent"
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      aria-invalid={Boolean(fieldErrors.consent)}
                      aria-describedby={fieldErrors.consent ? 'err-consent' : undefined}
                      className="mt-1 rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                    />
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      I agree to be contacted by Technova regarding my inquiry.
                    </span>
                  </label>
                  {fieldErrors.consent && (
                    <p id="err-consent" className="mt-1 font-body text-body-sm text-light-error">
                      {fieldErrors.consent}
                    </p>
                  )}
                </div>

                {status === 'success' && (
                  <div
                    className="p-gutter-md rounded-md bg-light-secondary-tint border border-light-secondary/30 text-light-secondary flex items-start gap-gutter-sm"
                    role="status"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-col gap-2">
                      <p className="font-label text-label-md">
                        {emailSent ? 'Project Inquiry Sent to Email' : 'Project Inquiry Received'}
                      </p>
                      <p className="font-body text-body-sm">
                        {emailSent
                          ? `Your details have been forwarded to ${SITE_CONTACT.email}.`
                          : `We saved your inquiry and prepared a direct email to ${SITE_CONTACT.email}.`}
                        {referenceId ? ` Reference: ${referenceId}.` : ''}
                      </p>
                      {mailtoFallback && (
                        <a
                          href={mailtoFallback}
                          className="self-start inline-flex items-center gap-1.5 font-label text-label-sm underline underline-offset-2 hover:opacity-80"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Send copy via Email app</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {status === 'error' && submitError && (
                  <div
                    className="p-gutter-md rounded-md bg-light-error-container border border-light-error/30 text-light-on-error-container flex items-start gap-gutter-sm"
                    role="alert"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-light-error" aria-hidden="true" />
                    <div className="flex flex-col gap-2">
                      <p className="font-label text-label-md text-light-error">
                        Unable to Submit Inquiry
                      </p>
                      <p className="font-body text-body-sm mt-0.5">{submitError}</p>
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
                  className="inline-flex items-center justify-center gap-gutter-sm w-full py-3.5 px-gutter-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
                >
                  <span>
                    {status === 'submitting' ? 'Sending Inquiry...' : 'Send Project Inquiry'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW IT WORKS */}
      <section className="bg-light-surface py-section-md lg:py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-2xl mx-auto text-center mb-gutter-xl">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              What Happens After You Contact Us?
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <div
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-light-outline-variant z-0"
              aria-hidden="true"
            />
            {CONTACT_PROCESS_STEPS.map((item) => {
              const iconBg =
                item.variant === 'primary'
                  ? 'bg-light-primary text-light-on-primary'
                  : item.variant === 'primary-tint'
                  ? 'bg-light-primary-tint text-light-primary border border-light-outline-variant'
                  : item.variant === 'secondary-tint'
                  ? 'bg-light-secondary-tint text-light-secondary border border-light-outline-variant'
                  : 'bg-light-secondary text-light-on-secondary';

              return (
                <div
                  key={item.step}
                  className="relative z-10 h-full bg-light-surface border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-center justify-between mb-gutter-xs">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center ${iconBg}`}>
                      {renderStepIcon(item.icon)}
                    </div>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">{item.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: FINAL CTA */}
      <section className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="technova-cta-gradient rounded-xl px-gutter-lg py-section-sm sm:p-section-md text-center text-light-on-primary shadow-md flex flex-col items-center gap-gutter-lg">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-primary max-w-2xl text-balance">
              Great Things Start With a Conversation.
            </h2>
            <p className="font-body text-body-lg text-light-on-primary/90 max-w-prose text-pretty">
              Have an idea in mind? Let&apos;s turn it into something meaningful.
            </p>
            <div className="pt-gutter-xs w-full sm:w-auto">
              <button
                type="button"
                onClick={focusForm}
                className="inline-flex items-center justify-center gap-gutter-sm w-full sm:w-auto px-gutter-lg py-3.5 rounded bg-light-surface text-light-on-surface font-label text-label-lg shadow-sm hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
