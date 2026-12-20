import { Globe, Github, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { TechnovaLogo } from './TechnovaLogo';
import { MAILTO_URL, SITE_CONTACT, WHATSAPP_URL, type PageRoute } from '../data/siteData';

interface FooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ currentPage, onNavigate }: FooterProps) {
  return (
    <footer className="bg-dark-background border-t border-dark-outline-variant pt-section-sm pb-gutter-xl text-dark-on-surface">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-dark-outline-variant">
          <div className="lg:col-span-3 flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('home', 'home')}
              aria-label="Technova Home"
              className="inline-flex items-center self-start bg-light-surface px-3.5 py-2 rounded-md shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <TechnovaLogo />
            </button>
            <p className="font-body text-body-sm text-dark-on-surface-variant max-w-sm">
              Technova is an AI-powered digital growth and career branding studio helping businesses
              grow and students build their professional identities through creativity and
              technology.
            </p>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('contact', 'inquiry-form-section')}
                aria-label="Connect with Technova on LinkedIn"
                className="w-9 h-9 rounded bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-primary hover:border-dark-primary flex items-center justify-center transition-colors duration-150 cursor-pointer"
              >
                <Linkedin className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact', 'inquiry-form-section')}
                aria-label="Connect with Technova on Instagram"
                className="w-9 h-9 rounded bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-primary hover:border-dark-primary flex items-center justify-center transition-colors duration-150 cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact', 'inquiry-form-section')}
                aria-label="Connect with Technova on GitHub"
                className="w-9 h-9 rounded bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-primary hover:border-dark-primary flex items-center justify-center transition-colors duration-150 cursor-pointer"
              >
                <Github className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'home')}
                aria-label="Technova Website"
                className="w-9 h-9 rounded bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-primary hover:border-dark-primary flex items-center justify-center transition-colors duration-150 cursor-pointer"
              >
                <Globe className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-gutter-sm items-start">
            <h3 className="font-headline text-label-md text-dark-on-surface tracking-wide mb-gutter-xs">
              Navigation
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('home', 'home')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'about')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'services')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'work')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 cursor-pointer"
            >
              Our Work
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'pricing')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 cursor-pointer"
            >
              Pricing
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'contact-hero')}
              className={`font-body text-body-sm transition-colors duration-150 cursor-pointer ${
                currentPage === 'contact'
                  ? 'text-dark-primary'
                  : 'text-dark-on-surface-variant hover:text-dark-primary'
              }`}
            >
              Contact
            </button>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-gutter-sm items-start">
            <h3 className="font-headline text-label-md text-dark-on-surface tracking-wide mb-gutter-xs">
              Business
            </h3>
            {[
              'Website Development',
              'Social Media Design',
              'AI Video Production',
              'Brand Identity',
              'AI Automation',
            ].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => onNavigate('home', 'business-services')}
                className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 text-left cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="lg:col-span-2 flex flex-col gap-gutter-sm items-start">
            <h3 className="font-headline text-label-md text-dark-on-surface tracking-wide mb-gutter-xs">
              Students
            </h3>
            {[
              'Portfolio Website',
              'Resume Building',
              'LinkedIn Optimization',
              'Mini Projects',
              'Final Year Guidance',
            ].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => onNavigate('home', 'student-services')}
                className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-secondary transition-colors duration-150 text-left cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-label-md text-dark-on-surface tracking-wide mb-gutter-xs">
              Contact
            </h3>
            <a
              href={MAILTO_URL}
              className="flex items-center gap-gutter-sm text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 break-all"
            >
              <Mail className="w-4 h-4 text-dark-primary shrink-0" aria-hidden="true" />
              <span>{SITE_CONTACT.email}</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-gutter-sm text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 tabular-nums"
            >
              <Phone className="w-4 h-4 text-dark-primary shrink-0" aria-hidden="true" />
              <span>{SITE_CONTACT.phoneDisplay}</span>
            </a>
            <div className="flex items-center gap-gutter-sm text-body-sm text-dark-on-surface-variant">
              <MapPin className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
              <span>{SITE_CONTACT.location}</span>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-body-sm text-dark-on-surface-variant">
          <p>© 2026 Technova. All Rights Reserved.</p>
          <p>AI-Powered Digital Growth &amp; Career Branding Studio</p>
        </div>
      </div>
    </footer>
  );
}
