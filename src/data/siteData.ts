export type PageRoute = 'home' | 'contact';

export type PortfolioCategory =
  | 'All'
  | 'Websites'
  | 'Branding'
  | 'Social Media'
  | 'AI Projects'
  | 'Student Portfolios';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon:
    | 'globe'
    | 'palette'
    | 'clapperboard'
    | 'pen-tool'
    | 'bot'
    | 'layout-template'
    | 'laptop'
    | 'file-text'
    | 'linkedin'
    | 'code-2'
    | 'compass'
    | 'award';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  image: string;
  description: string;
  outcome: string;
  deliverables: string[];
}

export interface PricingPackage {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  billingLabel: string;
  recommended?: boolean;
  comingSoon?: boolean;
  ctaLabel: string;
  inquiryTopic: string;
  features: string[];
  track: 'business' | 'student';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: 'search' | 'map' | 'hammer' | 'rocket' | 'send' | 'messages-square' | 'file-check-2';
  variant: 'primary' | 'primary-tint' | 'secondary-tint' | 'secondary';
}

export interface WhyItem {
  title: string;
  description: string;
  icon: 'brain-circuit' | 'gem' | 'sliders-horizontal' | 'shield-check' | 'lightbulb' | 'cpu' | 'message-square-text';
  tone: 'primary' | 'secondary';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONTACT = {
  email: 'hello.createwithujjawal@gmail.com',
  phoneDisplay: '+91 79061 98523',
  whatsappNumber: '917906198523',
  location: 'Global Digital Studio',
};

export const MAILTO_URL = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
  'Project Inquiry — Technova'
)}`;

export const WHATSAPP_URL = `https://wa.me/${SITE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
  'Hi Technova, I would like to discuss a project.'
)}`;

export const BUSINESS_PATH_ITEMS = [
  'Website Development',
  'Social Media Creative Design',
  'AI Video Production',
  'Branding & Digital Identity',
  'AI Automation Solutions',
  'Business Landing Pages',
];

export const STUDENT_PATH_ITEMS = [
  'Personal Portfolio Websites',
  'Professional Resume Building',
  'LinkedIn Profile Optimization',
  'Mini Projects & Development',
  'Final Year Project Guidance',
  'Personal Branding',
];

export const BUSINESS_SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    number: '01',
    title: 'Website Development',
    description:
      'Modern, responsive, and conversion-focused websites for businesses and startups.',
    icon: 'globe',
  },
  {
    id: 'social-design',
    number: '02',
    title: 'Social Media Design',
    description:
      'Professional social media creatives, posts, carousels, and marketing designs.',
    icon: 'palette',
  },
  {
    id: 'ai-video',
    number: '03',
    title: 'AI Video Production',
    description:
      'Engaging AI-powered promotional videos, reels, and digital content.',
    icon: 'clapperboard',
  },
  {
    id: 'brand-identity',
    number: '04',
    title: 'Brand Identity Design',
    description:
      'Professional logos, brand guidelines, and cohesive visual identities.',
    icon: 'pen-tool',
  },
  {
    id: 'ai-automation',
    number: '05',
    title: 'AI Automation',
    description:
      'Intelligent workflows, chatbots, and AI integrations to streamline operations.',
    icon: 'bot',
  },
  {
    id: 'landing-page',
    number: '06',
    title: 'Landing Page Design',
    description:
      'High-converting landing pages designed to generate leads and increase engagement.',
    icon: 'layout-template',
  },
];

export const STUDENT_SERVICES: ServiceItem[] = [
  {
    id: 'portfolio-site',
    number: '01',
    title: 'Portfolio Website',
    description:
      'Personalized portfolio websites that showcase skills, projects, and achievements.',
    icon: 'laptop',
  },
  {
    id: 'resume-building',
    number: '02',
    title: 'Resume Building',
    description:
      'ATS-friendly professional resumes tailored to career opportunities.',
    icon: 'file-text',
  },
  {
    id: 'linkedin-opt',
    number: '03',
    title: 'LinkedIn Optimization',
    description:
      'Strategic LinkedIn profile improvements to strengthen professional visibility.',
    icon: 'linkedin',
  },
  {
    id: 'mini-projects',
    number: '04',
    title: 'Mini Projects',
    description:
      'Practical development projects to strengthen technical skills and project portfolios.',
    icon: 'code-2',
  },
  {
    id: 'final-year',
    number: '05',
    title: 'Final Year Project Guidance',
    description:
      'Structured technical guidance, development assistance, and documentation support.',
    icon: 'compass',
  },
  {
    id: 'personal-branding',
    number: '06',
    title: 'Personal Branding',
    description:
      'Build a consistent professional identity across digital platforms.',
    icon: 'award',
  },
];

export const WHY_CHOOSE_HOME: WhyItem[] = [
  {
    title: 'AI-Powered Approach',
    description: 'Use modern AI tools and technologies to create smarter solutions.',
    icon: 'brain-circuit',
    tone: 'primary',
  },
  {
    title: 'Creative Excellence',
    description:
      'Focus on clean design, strong visual identity, and exceptional user experience.',
    icon: 'gem',
    tone: 'secondary',
  },
  {
    title: 'Tailored Solutions',
    description:
      "Every project is designed around the client's specific goals and requirements.",
    icon: 'sliders-horizontal',
    tone: 'primary',
  },
  {
    title: 'End-to-End Support',
    description:
      'From initial planning to final delivery, provide a structured and transparent experience.',
    icon: 'shield-check',
    tone: 'secondary',
  },
];

export const WHY_CONNECT_CONTACT: WhyItem[] = [
  {
    title: 'Personalized Approach',
    description: 'Solutions tailored to your goals and requirements.',
    icon: 'sliders-horizontal',
    tone: 'primary',
  },
  {
    title: 'Creative Thinking',
    description: 'Fresh ideas combined with practical execution.',
    icon: 'lightbulb',
    tone: 'secondary',
  },
  {
    title: 'Modern Technology',
    description: 'AI-powered tools and modern development practices.',
    icon: 'cpu',
    tone: 'primary',
  },
  {
    title: 'Transparent Communication',
    description: 'Clear project discussions, expectations, and updates.',
    icon: 'message-square-text',
    tone: 'secondary',
  },
];

export const PORTFOLIO_FILTERS: PortfolioCategory[] = [
  'All',
  'Websites',
  'Branding',
  'Social Media',
  'AI Projects',
  'Student Portfolios',
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'saas-web-platform',
    title: 'Modern SaaS Web Experience',
    category: 'Websites',
    image: '/src/assets/images/work_website_saas_1797769746863.jpg',
    description:
      'Conversion-focused responsive web architecture designed with clean typography and streamlined user journeys.',
    outcome: 'Structured multi-page architecture built for speed, clarity, and demo conversions.',
    deliverables: ['Responsive UI System', 'Performance Optimization', 'Lead Capture Flows'],
  },
  {
    id: 'tech-brand-system',
    title: 'Geometric Brand Identity System',
    category: 'Branding',
    image: '/src/assets/images/work_brand_identity_1797769746338.jpg',
    description:
      'Cohesive visual identity, logo system, and brand guidelines crafted for a modern technology venture.',
    outcome: 'Unified print and digital identity spanning stationery, typography, and icon grid.',
    deliverables: ['Primary & Sub-Mark Logos', 'Color & Type Guidelines', 'Stationery Suite'],
  },
  {
    id: 'social-campaign-kit',
    title: 'Digital Growth Carousel Suite',
    category: 'Social Media',
    image: '/src/assets/images/work_social_media_1797769747942.jpg',
    description:
      'Modular social media creative templates and visual storytelling assets built for consistent audience engagement.',
    outcome: 'Reusable carousel layouts enabling consistent multi-channel publishing.',
    deliverables: ['Carousel Template Kit', 'Visual Grid System', 'Campaign Export Assets'],
  },
  {
    id: 'ai-workflow-engine',
    title: 'Intelligent Workflow Automation',
    category: 'AI Projects',
    image: '/src/assets/images/work_ai_automation_1797769748154.jpg',
    description:
      'AI-powered conversational assistant and automated lead routing pipeline to streamline business operations.',
    outcome: 'Eliminated repetitive triage steps across onboarding, CRM routing, and responses.',
    deliverables: ['AI Assistant Logic', 'Automated Lead Routing', 'API Integrations'],
  },
  {
    id: 'developer-portfolio',
    title: 'Interactive Developer Portfolio',
    category: 'Student Portfolios',
    image: '/src/assets/images/work_student_portfolio_1797769748414.jpg',
    description:
      'Recruiter-ready personal portfolio website highlighting technical projects, skills, and career narrative.',
    outcome: 'Paired live showcase website with a matching ATS-friendly resume and LinkedIn profile.',
    deliverables: ['Live Portfolio Site', 'ATS Resume Design', 'LinkedIn Narrative'],
  },
  {
    id: 'product-launch-landing',
    title: 'High-Converting Product Landing Page',
    category: 'Websites',
    image: '/src/assets/images/work_landing_page_1797769749479.jpg',
    description:
      'Focused product launch page engineered for clarity, fast load performance, and measurable lead capture.',
    outcome: 'Clear visual hierarchy guiding visitors directly from headline to pre-order CTA.',
    deliverables: ['Landing Page Build', 'Conversion Copy Layout', 'Mobile-First Design'],
  },
];

export const HOME_PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'STEP 01',
    title: 'Discover',
    description: 'Understand client requirements, goals, audience, and expectations.',
    icon: 'search',
    variant: 'primary',
  },
  {
    step: 'STEP 02',
    title: 'Strategize',
    description: 'Plan the project, select the right tools, and create the design direction.',
    icon: 'map',
    variant: 'primary-tint',
  },
  {
    step: 'STEP 03',
    title: 'Create',
    description: 'Develop, design, and implement the proposed solution.',
    icon: 'hammer',
    variant: 'secondary-tint',
  },
  {
    step: 'STEP 04',
    title: 'Deliver & Grow',
    description: 'Deliver the final product, collect feedback, and provide agreed support.',
    icon: 'rocket',
    variant: 'secondary',
  },
];

export const CONTACT_PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'STEP 01',
    title: 'Submit Your Inquiry',
    description: 'Tell us about your requirements and goals.',
    icon: 'send',
    variant: 'primary',
  },
  {
    step: 'STEP 02',
    title: 'Initial Discussion',
    description: 'We review your inquiry and discuss the project.',
    icon: 'messages-square',
    variant: 'primary-tint',
  },
  {
    step: 'STEP 03',
    title: 'Proposal & Planning',
    description: 'We share the proposed scope, timeline, and pricing.',
    icon: 'file-check-2',
    variant: 'secondary-tint',
  },
  {
    step: 'STEP 04',
    title: "Let's Get Started",
    description: 'Once everything is agreed upon, we begin working together.',
    icon: 'rocket',
    variant: 'secondary',
  },
];

export const BUSINESS_PACKAGES: PricingPackage[] = [
  {
    id: 'biz-starter',
    name: 'Starter',
    description:
      'Essential digital presence for emerging brands and early-stage ventures.',
    priceLabel: '₹2,999',
    billingLabel: 'Starting at',
    ctaLabel: 'Get Started',
    inquiryTopic: 'Business Starter Package (₹2,999)',
    track: 'business',
    features: [
      'Responsive Landing Page',
      '2 Months Support',
      'Starter Social Media Templates',
      'Contact & Lead Capture Setup',
    ],
  },
  {
    id: 'biz-growth',
    name: 'Growth',
    description:
      'Complete website, branding, and AI content engine for scaling businesses.',
    priceLabel: '₹4,999',
    billingLabel: 'Starting at',
    recommended: true,
    ctaLabel: 'Get Started',
    inquiryTopic: 'Business Growth Package (₹4,999)',
    track: 'business',
    features: [
      'Multi-Page Business Website',
      '3 Months Support',
      'Social Media Creative Pack',
      'Brand Identity & AI Content Setup',
    ],
  },
  {
    id: 'biz-premium',
    name: 'Premium',
    description:
      'End-to-end digital transformation with custom AI workflows and ongoing support.',
    priceLabel: 'Custom',
    billingLabel: 'Tailored scope',
    comingSoon: true,
    ctaLabel: 'Coming Soon',
    inquiryTopic: 'Business Premium Package (Early Access)',
    track: 'business',
    features: [
      'Custom Web Platform & CMS',
      'AI Chatbots & Workflow Automation',
      'Ongoing Creative & Video Production',
      'Priority Technical Support',
    ],
  },
];

export const STUDENT_PACKAGES: PricingPackage[] = [
  {
    id: 'stu-starter',
    name: 'Career Starter',
    description:
      'Foundational career assets to help students apply with confidence.',
    priceLabel: '₹299',
    billingLabel: 'One-time',
    ctaLabel: 'Get Started',
    inquiryTopic: 'Student Career Starter Package (₹299)',
    track: 'student',
    features: [
      'ATS-Friendly Professional Resume',
      'LinkedIn Profile Optimization',
    ],
  },
  {
    id: 'stu-pro',
    name: 'Portfolio Pro',
    description:
      'Personal portfolio website paired with resume and LinkedIn branding.',
    priceLabel: '₹599',
    billingLabel: 'One-time',
    recommended: true,
    ctaLabel: 'Get Started',
    inquiryTopic: 'Student Portfolio Pro Package (₹599)',
    track: 'student',
    features: [
      'Custom Personal Portfolio Website',
      'ATS-Friendly Resume',
      'LinkedIn Optimization',
    ],
  },
  {
    id: 'stu-accelerator',
    name: 'Career Accelerator',
    description:
      'Comprehensive final year project guidance and full career identity.',
    priceLabel: 'Custom',
    billingLabel: 'Complete track',
    comingSoon: true,
    ctaLabel: 'Coming Soon',
    inquiryTopic: 'Student Career Accelerator Package (Early Access)',
    track: 'student',
    features: [
      'Mini Project with Complete Report',
      'Live Portfolio Website',
      'ATS Resume & LinkedIn Branding',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What services does Technova provide?',
    answer:
      'Technova provides digital growth services for businesses—including website development, social media design, AI video production, brand identity, AI automation, and landing pages—alongside career branding services for students, such as personal portfolios, ATS resumes, LinkedIn optimization, mini projects, and final year project guidance.',
  },
  {
    question: 'Do you work with both businesses and students?',
    answer:
      'Yes. We operate with two dedicated tracks so startups, agencies, and businesses receive conversion-focused digital solutions while students receive practical, industry-ready career assets.',
  },
  {
    question: 'How can I get started with a project?',
    answer:
      'Click "Let\'s Talk" or "Start Your Project" to share your goals. We will schedule a brief discovery conversation to understand your requirements and recommend the right approach.',
  },
  {
    question: 'Do you offer customized packages?',
    answer:
      'Yes. Every package can be tailored to your exact scope, timeline, and goals. We provide custom quotes after reviewing what you need.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Timelines depend on project complexity. Career assets and landing pages typically move quickly, while full websites, brand systems, and AI automations follow a structured milestone schedule agreed upfront.',
  },
  {
    question: 'Can I request changes during development?',
    answer:
      'Yes. We share progress at key stages—design direction, build, and pre-launch—so you can review and request refinements before final delivery.',
  },
  {
    question: 'How can I contact your team?',
    answer:
      'You can reach us directly through the inquiry form on our Contact page, or by email and WhatsApp listed below.',
  },
];

export const INQUIRY_SERVICE_OPTIONS = {
  business: [
    'Website Development',
    'Social Media Design',
    'AI Video Production',
    'Branding & Logo Design',
    'AI Automation',
    'Landing Page Development',
    'Other',
  ],
  student: [
    'Portfolio Website',
    'Resume Building',
    'LinkedIn Optimization',
    'Mini Projects',
    'Final Year Project Guidance',
    'Personal Branding',
    'Other',
  ],
};
