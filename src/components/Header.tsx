import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TechnovaLogo } from './TechnovaLogo';
import { type PageRoute } from '../data/siteData';

interface HeaderProps {
  currentPage: PageRoute;
  activeSection: string;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const NAV_ITEMS: Array<{ label: string; page: PageRoute; sectionId: string }> = [
  { label: 'Home', page: 'home', sectionId: 'home' },
  { label: 'About', page: 'home', sectionId: 'about' },
  { label: 'Services', page: 'home', sectionId: 'services' },
  { label: 'Our Work', page: 'home', sectionId: 'work' },
  { label: 'Pricing', page: 'home', sectionId: 'pricing' },
  { label: 'Contact', page: 'contact', sectionId: 'contact-hero' },
];

export function Header({
  currentPage,
  activeSection,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onNavigate('contact', 'inquiry-form-section');
  };

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.page === 'contact') {
      return currentPage === 'contact';
    }
    return currentPage === 'home' && activeSection === item.sectionId;
  };

  return (
    <header className="sticky top-0 z-50 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl h-16 lg:h-20 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'home')}
          aria-label="Technova Home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded whitespace-nowrap cursor-pointer"
        >
          <TechnovaLogo />
        </button>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.page, item.sectionId)}
                aria-current={active ? 'page' : undefined}
                className={`font-label text-title-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded py-1 border-b-2 ${
                  active
                    ? 'text-light-primary border-light-primary'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="inline-flex items-center justify-center px-3.5 sm:px-gutter-lg py-2 sm:py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md sm:text-title-md shadow-sm hover:bg-light-primary-container hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-[transform,background-color] duration-150 ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            Let&apos;s Talk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu-drawer"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu-drawer"
          className="md:hidden border-t border-light-outline-variant bg-light-surface px-gutter-md py-gutter-lg"
        >
          <nav className="flex flex-col gap-gutter-sm" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.page, item.sectionId)}
                  className={`text-left font-label text-label-lg py-2 px-2 rounded transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'text-light-primary bg-light-primary-tint/60'
                      : 'text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-gutter-sm inline-flex items-center justify-center w-full px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
            >
              Let&apos;s Talk
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
