export const BRAND = {
  name: 'ARJUNA 00AM',
  tagline: 'Beyond Ideas. Into Reality.',
  positioning: 'Independent Digital Technology & Creative Solutions',
  email: 'arjuna00am@gmail.com',
  emailHref: 'mailto:arjuna00am@gmail.com',
  whatsappDisplay: '+91 88660 77505',
  whatsappBaseUrl: 'https://wa.me/918866077505',
  founder: {
    name: 'Parth Patel',
    role: 'Founder, ARJUNA 00AM',
    description:
      'Driven by a passion for technology, design and problem-solving, Parth founded ARJUNA 00AM with the vision of helping businesses turn ideas into practical digital solutions.',
    portfolioUrl: 'https://parthpatel-ashy.vercel.app/',
    linkedinUrl: 'https://www.linkedin.com/in/parth-patel-468772336/',
  },
} as const;

export function buildWhatsAppHref(serviceTitle?: string): string {
  if (!serviceTitle) {
    return BRAND.whatsappBaseUrl;
  }
  const message = `Hello ARJUNA 00AM, I would like to discuss ${serviceTitle}.`;
  return `${BRAND.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoHref(serviceTitle?: string): string {
  if (!serviceTitle) {
    return BRAND.emailHref;
  }
  const subject = `Project Enquiry — ${serviceTitle}`;
  return `${BRAND.emailHref}?subject=${encodeURIComponent(subject)}`;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  label: string;
  description: string;
  /** Planned dedicated route; links currently enquire via #contact until built. */
  plannedRoute: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    number: '01',
    title: 'WEB DEVELOPMENT',
    label: 'Web Development',
    description:
      'Professional websites, e-commerce platforms, landing pages and custom web applications.',
    plannedRoute: '/services/web-development',
  },
  {
    id: 'application-development',
    number: '02',
    title: 'APPLICATION DEVELOPMENT',
    label: 'Application Development',
    description:
      'Mobile applications, custom software and app publishing assistance.',
    plannedRoute: '/services/application-development',
  },
  {
    id: 'ai-business-automation',
    number: '03',
    title: 'AI & BUSINESS AUTOMATION',
    label: 'AI & Business Automation',
    description:
      'Intelligent integrations, workflow automation and streamlined business processes.',
    plannedRoute: '/services/ai-business-automation',
  },
  {
    id: 'social-media-management',
    number: '04',
    title: 'SOCIAL MEDIA MANAGEMENT',
    label: 'Social Media Management',
    description:
      'Digital presence management, content planning and social media operations.',
    plannedRoute: '/services/social-media-management',
  },
  {
    id: 'maintenance-support',
    number: '05',
    title: 'MAINTENANCE & SUPPORT',
    label: 'Maintenance & Support',
    description:
      'Technical maintenance, updates, bug fixes and ongoing support.',
    plannedRoute: '/services/maintenance-support',
  },
];

export interface ValueItem {
  number: string;
  title: string;
  description: string;
  iconKey: 'design' | 'engineering' | 'execution' | 'support';
}

export const VALUES: ValueItem[] = [
  {
    number: '01',
    title: 'Thoughtful by design',
    description: 'Every detail has a purpose.',
    iconKey: 'design',
  },
  {
    number: '02',
    title: 'Engineered to perform',
    description: 'Technology selected around actual requirements.',
    iconKey: 'engineering',
  },
  {
    number: '03',
    title: 'End-to-end execution',
    description: 'From the first conversation to deployment.',
    iconKey: 'execution',
  },
  {
    number: '04',
    title: 'Support beyond launch',
    description: 'Ongoing support based on the agreed service scope.',
    iconKey: 'support',
  },
];

export interface IndustryItem {
  id: string;
  name: string;
  iconKey:
    | 'education'
    | 'healthcare'
    | 'retail'
    | 'realestate'
    | 'hospitality'
    | 'professional'
    | 'startups'
    | 'manufacturing';
}

export const INDUSTRIES: IndustryItem[] = [
  { id: 'education', name: 'Education', iconKey: 'education' },
  { id: 'healthcare', name: 'Healthcare', iconKey: 'healthcare' },
  { id: 'retail', name: 'Retail & E-commerce', iconKey: 'retail' },
  { id: 'realestate', name: 'Real Estate', iconKey: 'realestate' },
  { id: 'hospitality', name: 'Food & Hospitality', iconKey: 'hospitality' },
  { id: 'professional', name: 'Professional Services', iconKey: 'professional' },
  {
    id: 'startups',
    name: 'Startups & Small Businesses',
    iconKey: 'startups',
  },
  { id: 'manufacturing', name: 'Manufacturing', iconKey: 'manufacturing' },
];

export interface ProcessStep {
  number: string;
  title: string;
  note: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    note: 'Understanding goals, context and audience.',
  },
  {
    number: '02',
    title: 'Plan',
    note: 'Defining scope, structure and technical direction.',
  },
  {
    number: '03',
    title: 'Design',
    note: 'Shaping clear, purposeful interfaces and flows.',
  },
  {
    number: '04',
    title: 'Develop',
    note: 'Building reliable, responsive digital systems.',
  },
  {
    number: '05',
    title: 'Launch',
    note: 'Testing thoroughly and deploying smoothly.',
  },
  {
    number: '06',
    title: 'Maintain',
    note: 'Keeping everything updated and dependable.',
  },
];

export interface AboutPhilosophyItem {
  number: string;
  title: string;
  description: string;
  iconKey: ValueItem['iconKey'];
}

export const ABOUT_STORY = [
  'ARJUNA 00AM was founded with a simple belief: technology should create real value, not just look impressive.',
  'What begins as an idea deserves thoughtful planning, purposeful design and reliable execution. Our approach brings technology and creativity together to help businesses build stronger digital foundations.',
  'From websites and applications to intelligent automation and digital management, we focus on turning possibilities into practical solutions.',
  'ARJUNA 00AM represents a commitment to exploring ideas, solving problems and building digital experiences that move businesses forward.',
] as const;

export const ABOUT_VISION =
  'To make meaningful technology and digital innovation accessible to businesses, helping them grow, adapt and move confidently into the future.';

export const ABOUT_MISSION =
  'To transform ideas into reliable digital solutions through thoughtful design, modern technology and a commitment to quality, usability and long-term value.';

export const ABOUT_PHILOSOPHY: AboutPhilosophyItem[] = [
  {
    number: '01',
    title: 'Purpose Before Technology',
    description:
      'Every solution should begin with understanding the problem. We focus on building what actually creates value.',
    iconKey: 'design',
  },
  {
    number: '02',
    title: 'Thoughtful by Design',
    description:
      'We believe good design is more than appearance. It should make digital experiences simple, intuitive and meaningful.',
    iconKey: 'engineering',
  },
  {
    number: '03',
    title: 'Built to Perform',
    description:
      'We value clean execution, reliable functionality and technology that supports real-world requirements.',
    iconKey: 'execution',
  },
  {
    number: '04',
    title: 'Beyond the Launch',
    description:
      'Our relationship with a project should not end when it goes live. We believe in continuous improvement, maintenance and long-term support.',
    iconKey: 'support',
  },
];

export const ABOUT_FOUNDER_BIO = [
  'Driven by a passion for technology, design and problem-solving, Parth Patel founded ARJUNA 00AM with the vision of helping businesses turn ideas into practical digital solutions.',
  'His interests span web development, application development, emerging technologies and building solutions that solve real-world problems.',
  'Through ARJUNA 00AM, he aims to bring thoughtful ideas and modern technology together to create meaningful digital experiences.',
] as const;

export const PAGE_META = {
  home: {
    title: 'ARJUNA 00AM — Beyond Ideas. Into Reality.',
    description:
      'ARJUNA 00AM is an independent digital technology and creative solutions agency offering web design & development, mobile applications, AI & business automation, social media management, and ongoing maintenance.',
  },
  about: {
    title: 'About ARJUNA 00AM | Digital Technology & Creative Solutions',
    description:
      'Discover ARJUNA 00AM, an independent digital technology and creative solutions brand founded by Parth Patel, focused on building meaningful digital experiences.',
  },
  services: {
    title: 'Services | Web Development, Apps & AI Automation | ARJUNA 00AM',
    description:
      'Explore ARJUNA 00AM services including web development, application development, AI and business automation, social media management, and ongoing technical support.',
  },
  webDevelopment: {
    title: 'Web Development Services | Websites & Web Apps | ARJUNA 00AM',
    description:
      'Modern business websites, landing pages, e-commerce platforms, custom web applications and admin portals developed by ARJUNA 00AM around your actual requirements.',
  },
  applicationDevelopment: {
    title: 'Application Development Services | Mobile Apps & Custom Software | ARJUNA 00AM',
    description:
      'ARJUNA 00AM develops mobile applications, Android apps and custom business software with practical functionality, integrations and deployment assistance.',
  },
  aiAutomation: {
    title: 'AI & Business Automation Services | AI Solutions & Workflow Automation | ARJUNA 00AM',
    description:
      'ARJUNA 00AM provides AI-powered business solutions including intelligent chatbots, workflow automation, RAG systems, AI integration and custom AI applications.',
  },
  seo: {
    title: 'SEO Services | Technical, On-Page & Local SEO | ARJUNA 00AM',
    description:
      'Strategic technical SEO, on-page optimisation, ethical off-page SEO, local SEO, keyword research, and transparent reporting from ARJUNA 00AM to strengthen organic search visibility.',
  },
  branding: {
    title: 'Graphic Design & Branding Services | Visual Identity | ARJUNA 00AM',
    description:
      'Custom logo design, brand identity systems, social media graphics, marketing visuals, print collateral and packaging design crafted by ARJUNA 00AM.',
  },
  contact: {
    title: 'Contact ARJUNA 00AM | Start a Project Enquiry',
    description:
      'Start a conversation with ARJUNA 00AM about websites, applications, AI & business automation, SEO, or graphic design & branding via WhatsApp or email.',
  },
  capabilities: {
    title: 'Capabilities & Creative Approach | ARJUNA 00AM',
    description:
      'Explore ARJUNA 00AM’s capabilities across business websites, web and mobile applications, AI-powered solutions, UI/UX, SEO, and brand identity—plus our transparent project approach.',
  },
} as const;

export const LIVE_SERVICE_ROUTES: ReadonlySet<string> = new Set([
  '/services/web-development',
  '/services/application-development',
  '/services/ai-business-automation',
]);

export interface ServiceDivisionDetail {
  id: string;
  number: string;
  title: string;
  shortNavLabel: string;
  shortDescription: string;
  detailedDescription: string;
  offerings: readonly string[];
  ctaLabel: string;
  plannedRoute: string;
  plateKey: 'web' | 'app' | 'ai' | 'social' | 'maintenance';
  tone: 'light' | 'surface';
}

export const SERVICE_DIVISIONS: ServiceDivisionDetail[] = [
  {
    id: 'web-development',
    number: '01',
    title: 'Web Development',
    shortNavLabel: 'Web Development',
    shortDescription: 'Digital experiences that make your business stand out.',
    detailedDescription:
      'We design and develop modern, responsive and functional websites that help businesses establish a strong online presence, communicate their value and connect with customers.',
    offerings: [
      'Business and corporate websites',
      'Portfolio websites',
      'Landing pages',
      'E-commerce websites',
      'Custom web applications',
      'Admin dashboards and business portals',
      'Website redesign and optimisation',
    ],
    ctaLabel: 'Explore Web Development',
    plannedRoute: '/services/web-development',
    plateKey: 'web',
    tone: 'light',
  },
  {
    id: 'application-development',
    number: '02',
    title: 'Application Development',
    shortNavLabel: 'Applications',
    shortDescription: 'Powerful applications designed around real needs.',
    detailedDescription:
      'We build practical application solutions that help businesses simplify operations, improve accessibility and deliver better digital experiences to their users.',
    offerings: [
      'Android application development',
      'Mobile application solutions',
      'Custom business applications',
      'Application UI/UX implementation',
      'API and backend integration',
      'Play Store publishing assistance',
      'Application maintenance and updates',
    ],
    ctaLabel: 'Explore Application Development',
    plannedRoute: '/services/application-development',
    plateKey: 'app',
    tone: 'surface',
  },
  {
    id: 'ai-business-automation',
    number: '03',
    title: 'AI & Business Automation',
    shortNavLabel: 'AI & Automation',
    shortDescription: 'Make technology work smarter for your business.',
    detailedDescription:
      'We help businesses explore the potential of artificial intelligence and automation to simplify repetitive processes, improve workflows and create more efficient operations.',
    offerings: [
      'AI-powered business solutions',
      'AI integrations',
      'Workflow automation',
      'API integrations',
      'Business process automation',
      'Intelligent data processing',
      'Custom automation systems',
    ],
    ctaLabel: 'Explore AI & Automation',
    plannedRoute: '/services/ai-business-automation',
    plateKey: 'ai',
    tone: 'light',
  },
  {
    id: 'social-media-management',
    number: '04',
    title: 'Social Media Management',
    shortNavLabel: 'Social Media',
    shortDescription: 'Build a stronger and more consistent digital presence.',
    detailedDescription:
      'We help businesses manage and improve their social media presence through structured content planning, creative direction and consistent account management.',
    offerings: [
      'Social media strategy',
      'Content planning and calendars',
      'Social media account management',
      'Digital branding',
      'Creative content coordination',
      'Profile optimisation',
      'Performance monitoring and reporting',
    ],
    ctaLabel: 'Explore Social Media Management',
    plannedRoute: '/services/social-media-management',
    plateKey: 'social',
    tone: 'surface',
  },
  {
    id: 'maintenance-support',
    number: '05',
    title: 'Maintenance & Technical Support',
    shortNavLabel: 'Maintenance & Support',
    shortDescription: 'Reliable support beyond the launch.',
    detailedDescription:
      'We provide ongoing technical support to help websites and applications remain functional, updated and aligned with changing business requirements.',
    offerings: [
      'Website maintenance',
      'Application maintenance',
      'Bug fixing and troubleshooting',
      'Software updates',
      'Performance monitoring',
      'Technical assistance',
      'Ongoing improvement and support',
    ],
    ctaLabel: 'Explore Maintenance & Support',
    plannedRoute: '/services/maintenance-support',
    plateKey: 'maintenance',
    tone: 'light',
  },
];

export const SERVICES_WHY_ITEMS: AboutPhilosophyItem[] = [
  {
    number: '01',
    title: 'Understanding First',
    description:
      'We take time to understand your business, objectives and challenges before suggesting a solution.',
    iconKey: 'design',
  },
  {
    number: '02',
    title: 'Designed with Purpose',
    description:
      'We combine usability, thoughtful design and functionality to create meaningful digital experiences.',
    iconKey: 'engineering',
  },
  {
    number: '03',
    title: 'Technology That Fits',
    description:
      'We focus on selecting suitable technologies based on the actual requirements of each project.',
    iconKey: 'execution',
  },
  {
    number: '04',
    title: 'Support Beyond Delivery',
    description:
      'Our approach considers what happens after launch, including improvements, maintenance and ongoing support.',
    iconKey: 'support',
  },
];

export const SERVICES_PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    note: 'Understand your business, goals and requirements.',
  },
  {
    number: '02',
    title: 'Plan',
    note: 'Define the scope, priorities and execution approach.',
  },
  {
    number: '03',
    title: 'Design',
    note: 'Create the structure and visual direction.',
  },
  {
    number: '04',
    title: 'Develop',
    note: 'Build and integrate the required solution.',
  },
  {
    number: '05',
    title: 'Launch',
    note: 'Test, optimise and deploy the solution.',
  },
  {
    number: '06',
    title: 'Maintain',
    note: 'Provide support and improvements according to the agreed scope.',
  },
];
