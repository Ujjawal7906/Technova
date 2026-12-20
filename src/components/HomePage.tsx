import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  BrainCircuit,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clapperboard,
  Code2,
  Compass,
  Cpu,
  FileText,
  Gem,
  Globe,
  GraduationCap,
  Hammer,
  Laptop,
  Layers,
  LayoutTemplate,
  Linkedin,
  Map,
  Palette,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import {
  BUSINESS_PACKAGES,
  BUSINESS_PATH_ITEMS,
  BUSINESS_SERVICES,
  FAQ_ITEMS,
  HOME_PROCESS_STEPS,
  PORTFOLIO_FILTERS,
  PROJECTS_DATA,
  STUDENT_PACKAGES,
  STUDENT_PATH_ITEMS,
  STUDENT_SERVICES,
  WHY_CHOOSE_HOME,
  type PageRoute,
  type PortfolioCategory,
  type PricingPackage,
  type ProcessStep,
  type ProjectItem,
  type ServiceItem,
  type WhyItem,
} from '../data/siteData';
import { GeometricVisual } from './GeometricVisual';
import { PortfolioImage } from './PortfolioImage';

interface HomePageProps {
  onOpenInquiry: (topic: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

function renderServiceIcon(icon: ServiceItem['icon']) {
  const cls = 'w-6 h-6';
  switch (icon) {
    case 'globe':
      return <Globe className={cls} />;
    case 'palette':
      return <Palette className={cls} />;
    case 'clapperboard':
      return <Clapperboard className={cls} />;
    case 'pen-tool':
      return <PenTool className={cls} />;
    case 'bot':
      return <Bot className={cls} />;
    case 'layout-template':
      return <LayoutTemplate className={cls} />;
    case 'laptop':
      return <Laptop className={cls} />;
    case 'file-text':
      return <FileText className={cls} />;
    case 'linkedin':
      return <Linkedin className={cls} />;
    case 'code-2':
      return <Code2 className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'award':
      return <Award className={cls} />;
  }
}

function renderWhyIcon(icon: WhyItem['icon']) {
  const cls = 'w-5 h-5';
  switch (icon) {
    case 'brain-circuit':
      return <BrainCircuit className={cls} />;
    case 'gem':
      return <Gem className={cls} />;
    case 'sliders-horizontal':
      return <SlidersHorizontal className={cls} />;
    default:
      return <ShieldCheck className={cls} />;
  }
}

function renderProcessIcon(icon: ProcessStep['icon']) {
  const cls = 'w-5 h-5';
  switch (icon) {
    case 'search':
      return <Search className={cls} />;
    case 'map':
      return <Map className={cls} />;
    case 'hammer':
      return <Hammer className={cls} />;
    default:
      return <Rocket className={cls} />;
  }
}

function ServiceCard({
  service,
  accent,
  onLearnMore,
}: {
  service: ServiceItem;
  accent: 'primary' | 'secondary';
  onLearnMore: (topic: string) => void;
}) {
  const isPrimary = accent === 'primary';
  return (
    <article
      className={`group h-full bg-light-surface border border-light-outline-variant rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-[transform,box-shadow,border-color] duration-200 ease-card-hover flex flex-col justify-between ${
        isPrimary ? 'hover:border-light-primary' : 'hover:border-light-secondary'
      }`}
    >
      <div
        className={`h-1 w-full ${
          isPrimary ? 'bg-light-primary-container' : 'bg-light-secondary-container'
        }`}
      />
      <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm mb-gutter-xs">
            <div
              className={`w-12 h-12 rounded-lg border flex items-center justify-center transition-colors duration-150 ${
                isPrimary
                  ? 'bg-light-primary-tint border-light-primary/20 text-light-primary group-hover:bg-light-primary group-hover:text-light-on-primary'
                  : 'bg-light-secondary-tint border-light-secondary/20 text-light-secondary group-hover:bg-light-secondary group-hover:text-light-on-secondary'
              }`}
            >
              {renderServiceIcon(service.icon)}
            </div>
            <span className="font-mono text-mono-sm text-light-outline tabular-nums">
              {service.number}
            </span>
          </div>
          <h4
            className={`font-headline text-title-lg text-light-on-surface transition-colors duration-150 ${
              isPrimary ? 'group-hover:text-light-primary' : 'group-hover:text-light-secondary'
            }`}
          >
            {service.title}
          </h4>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {service.description}
          </p>
        </div>
        <div className="pt-gutter-md border-t border-light-outline-variant/60">
          <button
            type="button"
            onClick={() => onLearnMore(service.title)}
            className={`inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              isPrimary
                ? 'bg-light-primary-tint/70 text-light-primary hover:bg-light-primary hover:text-light-on-primary'
                : 'bg-light-secondary-tint/80 text-light-secondary hover:bg-light-secondary hover:text-light-on-secondary'
            }`}
          >
            <span>Learn More</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

function PricingCard({
  pkg,
  onSelect,
}: {
  pkg: PricingPackage;
  onSelect: (topic: string) => void;
}) {
  const isBiz = pkg.track === 'business';
  if (pkg.recommended) {
    return (
      <article
        className={`h-full bg-brand-navy border-2 rounded-xl overflow-hidden shadow-lg flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-200 ease-card-hover ${
          isBiz ? 'border-light-primary-container' : 'border-light-secondary-container'
        }`}
      >
        <div
          className={`h-1.5 ${
            isBiz ? 'bg-light-primary-container' : 'bg-light-secondary-container'
          }`}
          aria-hidden="true"
        />
        <div className="p-gutter-lg flex flex-col justify-between gap-gutter-lg flex-1">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h4 className="font-headline text-headline-sm text-dark-on-surface">{pkg.name}</h4>
                <p className="font-body text-body-sm text-dark-on-surface-variant mt-gutter-xs">
                  {pkg.description}
                </p>
              </div>
              <span
                className={`px-2.5 py-1 rounded font-label text-label-sm shrink-0 whitespace-nowrap ${
                  isBiz
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-secondary-container text-brand-navy'
                }`}
              >
                Recommended
              </span>
            </div>

            <div className="px-gutter-md py-gutter-sm rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex items-baseline justify-between gap-gutter-sm">
              <span
                className={`font-headline text-headline-md tabular-nums ${
                  isBiz ? 'text-dark-primary' : 'text-dark-secondary'
                }`}
              >
                {pkg.priceLabel}
              </span>
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                {pkg.billingLabel}
              </span>
            </div>

            <ul className="flex flex-col gap-gutter-sm text-body-sm text-dark-on-surface">
              {pkg.features.map((feat) => (
                <li key={feat} className="flex items-center gap-gutter-sm">
                  <span className="w-5 h-5 rounded-full bg-dark-surface-container flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-dark-secondary" aria-hidden="true" />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <footer>
            <button
              type="button"
              onClick={() => onSelect(pkg.inquiryTopic)}
              className={`w-full py-3 px-gutter-lg rounded-md font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                isBiz
                  ? 'bg-light-primary-container text-light-on-primary hover:bg-light-primary'
                  : 'bg-light-secondary-container text-brand-navy hover:opacity-95'
              }`}
            >
              {pkg.ctaLabel}
            </button>
          </footer>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`h-full bg-light-surface border border-light-outline-variant rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5 transition-[transform,box-shadow,border-color] duration-200 ease-card-hover ${
        isBiz ? 'hover:border-light-primary' : 'hover:border-light-secondary'
      }`}
    >
      <div
        className={`h-1 ${isBiz ? 'bg-light-primary/30' : 'bg-light-secondary/35'}`}
        aria-hidden="true"
      />
      <div className="p-gutter-lg flex flex-col justify-between gap-gutter-lg flex-1">
        <div className="flex flex-col gap-gutter-md">
          <div>
            <h4 className="font-headline text-headline-sm text-light-on-surface">{pkg.name}</h4>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
              {pkg.description}
            </p>
          </div>

          <div className="px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-baseline justify-between gap-gutter-sm">
            <span
              className={`font-headline text-headline-md tabular-nums ${
                isBiz ? 'text-light-primary' : 'text-light-secondary'
              }`}
            >
              {pkg.priceLabel}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {pkg.billingLabel}
            </span>
          </div>

          <ul className="flex flex-col gap-gutter-sm text-body-sm text-light-on-surface">
            {pkg.features.map((feat) => (
              <li key={feat} className="flex items-center gap-gutter-sm">
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    isBiz ? 'bg-light-primary-tint' : 'bg-light-secondary-tint'
                  }`}
                >
                  <Check
                    className={`w-3.5 h-3.5 ${
                      isBiz ? 'text-light-primary' : 'text-light-secondary'
                    }`}
                    aria-hidden="true"
                  />
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <footer>
          <button
            type="button"
            onClick={() => onSelect(pkg.inquiryTopic)}
            className={`w-full py-3 px-gutter-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              isBiz
                ? 'hover:border-light-primary hover:bg-light-primary-tint/50 hover:text-light-primary'
                : 'hover:border-light-secondary hover:bg-light-secondary-tint/50 hover:text-light-secondary'
            }`}
          >
            {pkg.ctaLabel}
          </button>
        </footer>
      </div>
    </article>
  );
}

export function HomePage({ onOpenInquiry, onSelectProject, onNavigate }: HomePageProps) {
  const [selectedFilter, setSelectedFilter] = useState<PortfolioCategory>('All');
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const filteredProjects =
    selectedFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedFilter);

  return (
    <main className="flex-1">
      {/* SECTION 2: HERO */}
      <section
        id="home"
        className="bg-light-surface technova-hero-gradient py-section-sm lg:py-section-lg overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
            <p className="font-label text-label-sm text-light-primary tracking-wide">
              AI-Powered Digital Growth &amp; Career Branding Studio
            </p>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Building Digital Experiences. Creating Future-Ready Careers.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              We help businesses grow with intelligent digital solutions and empower students to
              stand out with professional branding, modern portfolios, and career-focused
              technology.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-md pt-gutter-xs w-full sm:w-auto">
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home', 'services');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-[transform,background-color] duration-150 ease-state-change whitespace-nowrap shrink-0"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => onOpenInquiry('Project Collaboration')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-[border-color,background-color] duration-150 ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Let&apos;s Work Together</span>
              </button>
            </div>

            <div className="pt-gutter-md border-t border-light-outline-variant w-full flex flex-wrap items-center gap-x-gutter-xl gap-y-gutter-sm">
              <div className="flex items-center gap-gutter-sm text-light-on-surface">
                <span className="w-6 h-6 rounded-full bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="font-label text-label-md">Creative Digital Solutions</span>
              </div>
              <div className="flex items-center gap-gutter-sm text-light-on-surface">
                <span className="w-6 h-6 rounded-full bg-light-secondary-tint text-light-secondary flex items-center justify-center shrink-0">
                  <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="font-label text-label-md">AI-Powered Innovation</span>
              </div>
              <div className="flex items-center gap-gutter-sm text-light-on-surface">
                <span className="w-6 h-6 rounded-full bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                  <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="font-label text-label-md">Career-Focused Growth</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <GeometricVisual variant="home" className="max-w-[300px] sm:max-w-md" />
          </div>
        </div>
      </section>

      {/* SECTION 3: TRUST / VALUE PROPOSITION */}
      <section
        id="about"
        className="bg-light-surface-container-low py-section-md lg:py-section-lg border-y border-light-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-2xl mx-auto text-center mb-gutter-xl">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mb-gutter-md text-balance">
              One Studio. Two Paths to Growth.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Whether you&apos;re building a business or building your career, Technova helps you
              move forward with technology and creativity.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="h-full bg-light-surface border border-light-outline-variant rounded-xl p-gutter-lg sm:p-gutter-xl shadow-sm hover:shadow-md hover:border-light-primary transition-[box-shadow,border-color] duration-200 ease-card-hover flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary">
                    For Businesses
                  </span>
                  <span className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Grow Your Business Digitally
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Build a powerful online presence, engage your audience, and accelerate your
                  business with intelligent digital solutions.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
                  {BUSINESS_PATH_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-gutter-sm text-body-sm text-light-on-surface">
                      <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="pt-gutter-sm">
                <a
                  href="#business-services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'business-services');
                  }}
                  className="inline-flex items-center justify-center gap-gutter-sm w-full px-gutter-lg py-3.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Explore Business Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </footer>
            </article>

            <article className="h-full bg-light-surface border border-light-outline-variant rounded-xl p-gutter-lg sm:p-gutter-xl shadow-sm hover:shadow-md hover:border-light-secondary transition-[box-shadow,border-color] duration-200 ease-card-hover flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-secondary">
                    For Students
                  </span>
                  <span className="w-10 h-10 rounded-md bg-light-secondary-tint text-light-secondary flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Build Your Career Identity
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Stand out in the competitive job market with a professional digital presence and
                  industry-ready career assets.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
                  {STUDENT_PATH_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-gutter-sm text-body-sm text-light-on-surface">
                      <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="pt-gutter-sm">
                <a
                  href="#student-services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'student-services');
                  }}
                  className="inline-flex items-center justify-center gap-gutter-sm w-full px-gutter-lg py-3.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity duration-150 whitespace-nowrap"
                >
                  <span>Explore Student Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 4: SERVICES */}
      <section id="services" className="bg-light-surface py-section-md lg:py-section-lg scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-section-sm">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mb-gutter-md text-balance">
              What We Bring to the Table
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Creative execution, modern technology, and AI-powered solutions designed to deliver
              real value.
            </p>
          </div>

          <div id="business-services" className="flex flex-col gap-gutter-lg scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-light-primary-tint/60 border border-light-primary/15 rounded-xl px-gutter-lg py-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <div className="w-10 h-10 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shadow-sm shrink-0">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface tracking-tight">
                  Business Solutions
                </h3>
              </div>
              <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                06 Services
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {BUSINESS_SERVICES.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  accent="primary"
                  onLearnMore={onOpenInquiry}
                />
              ))}
            </div>
          </div>

          <div id="student-services" className="flex flex-col gap-gutter-lg scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-light-secondary-tint/70 border border-light-secondary/15 rounded-xl px-gutter-lg py-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <div className="w-10 h-10 rounded-lg bg-light-secondary text-light-on-secondary flex items-center justify-center shadow-sm shrink-0">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface tracking-tight">
                  Student Career Solutions
                </h3>
              </div>
              <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                06 Services
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {STUDENT_SERVICES.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  accent="secondary"
                  onLearnMore={onOpenInquiry}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE TECHNOVA */}
      <section className="bg-light-surface-container-low py-section-md lg:py-section-lg border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-2xl mx-auto text-center mb-gutter-xl">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mb-gutter-md text-balance">
              Why Choose Technova?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              We combine creativity, technology, and practical execution to turn ideas into
              meaningful digital outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {WHY_CHOOSE_HOME.map((item) => (
              <div
                key={item.title}
                className="h-full bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <div
                  className={`w-11 h-11 rounded-md flex items-center justify-center mb-gutter-xs ${
                    item.tone === 'primary'
                      ? 'bg-light-primary-tint text-light-primary'
                      : 'bg-light-secondary-tint text-light-secondary'
                  }`}
                >
                  {renderWhyIcon(item.icon)}
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR WORK / PORTFOLIO */}
      <section id="work" className="bg-light-surface py-section-md lg:py-section-lg scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-2xl mx-auto text-center mb-gutter-lg">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mb-gutter-md text-balance">
              Ideas Into Reality.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Explore our creative work, digital experiences, and technology-driven projects.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-gutter-sm mb-gutter-xl"
            role="tablist"
            aria-label="Portfolio categories"
          >
            {PORTFOLIO_FILTERS.map((cat) => {
              const active = selectedFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(cat)}
                  className={`px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="h-full bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden hover:border-light-primary hover:shadow-md hover:-translate-y-1 transition-[transform,box-shadow,border-color] duration-200 ease-card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video bg-light-surface-container-low overflow-hidden border-b border-light-outline-variant">
                    <PortfolioImage
                      src={project.image}
                      alt={project.title}
                      label={project.title}
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                    <p className="font-label text-label-sm text-light-primary">{project.category}</p>
                    <h3 className="font-headline text-title-lg text-light-on-surface mt-0.5">
                      {project.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {project.description}
                    </p>
                  </div>
                </div>
                <footer className="px-gutter-lg pb-gutter-lg pt-0">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline cursor-pointer"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: OUR WORKING PROCESS */}
      <section
        id="process"
        className="bg-light-surface-container-low py-section-md lg:py-section-lg border-y border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-2xl mx-auto text-center mb-gutter-xl">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              From Idea to Impact.
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <div
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-light-outline-variant z-0"
              aria-hidden="true"
            />
            {HOME_PROCESS_STEPS.map((item) => {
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
                  className="relative z-10 h-full bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-center justify-between mb-gutter-xs">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center ${iconBg}`}>
                      {renderProcessIcon(item.icon)}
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

      {/* SECTION 8: PRICING / PACKAGES */}
      <section id="pricing" className="bg-light-surface py-section-md lg:py-section-lg scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-section-sm">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mb-gutter-md text-balance">
              Solutions That Fit Your Goals.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Flexible packages for businesses and students at different stages of growth.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-md rounded-lg bg-light-primary-tint/70 border border-light-primary/15 px-gutter-lg py-gutter-md">
              <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Business Packages
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {BUSINESS_PACKAGES.map((pkg) => (
                <PricingCard
                  key={pkg.id}
                  pkg={pkg}
                  onSelect={(topic) =>
                    pkg.comingSoon
                      ? onOpenInquiry(topic)
                      : onNavigate('contact', 'inquiry-form-section')
                  }
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-md rounded-lg bg-light-secondary-tint/70 border border-light-secondary/20 px-gutter-lg py-gutter-md">
              <div className="w-10 h-10 rounded-md bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Student Packages
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {STUDENT_PACKAGES.map((pkg) => (
                <PricingCard
                  key={pkg.id}
                  pkg={pkg}
                  onSelect={(topic) =>
                    pkg.comingSoon
                      ? onOpenInquiry(topic)
                      : onNavigate('contact', 'inquiry-form-section')
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: FAQ */}
      <section
        id="faq"
        className="bg-light-surface-container-low py-section-md lg:py-section-lg border-t border-light-outline-variant"
      >
        <div className="max-w-3xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="text-center mb-gutter-xl">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`bg-light-surface border rounded-lg transition-[border-color,box-shadow] duration-150 ${
                    isOpen ? 'border-light-primary shadow-sm' : 'border-light-outline-variant'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-gutter-md p-gutter-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-lg cursor-pointer"
                  >
                    <span className="font-headline text-title-md text-light-on-surface">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-gutter-lg pb-gutter-lg pt-0 border-t border-light-outline-variant/60">
                      <p className="font-body text-body-md text-light-on-surface-variant pt-gutter-md">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CALL TO ACTION */}
      <section className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="technova-cta-gradient rounded-xl px-gutter-lg py-section-sm sm:p-section-md text-center text-light-on-primary shadow-md flex flex-col items-center gap-gutter-lg">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-primary max-w-2xl text-balance">
              Have an Idea? Let&apos;s Make It Happen.
            </h2>
            <p className="font-body text-body-lg text-light-on-primary/90 max-w-prose text-pretty">
              Whether you&apos;re growing a business or building your future career, Technova is
              ready to help you take the next step.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-gutter-md pt-gutter-xs w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onOpenInquiry('Start Your Project')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-light-surface text-light-on-surface font-label text-label-lg shadow-sm hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact', 'contact-hero')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded border border-light-on-primary/40 text-light-on-primary font-label text-label-lg hover:bg-light-on-primary/10 transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
