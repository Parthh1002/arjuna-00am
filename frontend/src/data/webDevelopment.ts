export interface WebOffering {
  number: string;
  title: string;
  description: string;
  iconKey: 'corporate' | 'portfolio' | 'landing' | 'ecommerce' | 'webapp' | 'portal';
}

export const WEB_OFFERINGS: WebOffering[] = [
  {
    number: '01',
    title: 'Business & Corporate Websites',
    description:
      'Professional websites that introduce your business, communicate your services and establish a strong online identity.',
    iconKey: 'corporate',
  },
  {
    number: '02',
    title: 'Portfolio Websites',
    description:
      'Personal and professional portfolio websites that showcase work, skills, achievements and capabilities.',
    iconKey: 'portfolio',
  },
  {
    number: '03',
    title: 'Landing Pages',
    description:
      'Focused landing pages designed to communicate a specific offer, product, service or campaign with clear calls to action.',
    iconKey: 'landing',
  },
  {
    number: '04',
    title: 'E-commerce Websites',
    description:
      'Online shopping experiences with product presentation, shopping functionality and suitable integrations according to project requirements.',
    iconKey: 'ecommerce',
  },
  {
    number: '05',
    title: 'Custom Web Applications',
    description:
      'Interactive web-based applications developed around specific business workflows, requirements and functionality.',
    iconKey: 'webapp',
  },
  {
    number: '06',
    title: 'Admin Dashboards & Business Portals',
    description:
      'Structured dashboards and portals that help businesses manage information, users, operations and relevant workflows.',
    iconKey: 'portal',
  },
];

export const WEB_PRINCIPLES = [
  {
    number: '01',
    title: 'Responsive Experience',
    description:
      'Layouts that adapt to mobile phones, tablets, laptops and desktop screens.',
  },
  {
    number: '02',
    title: 'User-Friendly Design',
    description:
      'Clear navigation, understandable content and intuitive interactions.',
  },
  {
    number: '03',
    title: 'Performance-Focused Development',
    description:
      'Optimised assets and efficient implementation to support a smooth browsing experience.',
  },
  {
    number: '04',
    title: 'Search Engine Readiness',
    description:
      'Technical SEO foundations, meaningful page structure and appropriate metadata.',
  },
  {
    number: '05',
    title: 'Scalable Architecture',
    description:
      'A development approach that considers future improvements and changing business requirements.',
  },
] as const;

export const WEB_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery',
    note: 'Understand the business, target audience, website goals and requirements.',
  },
  {
    number: '02',
    title: 'Planning',
    note: 'Define the sitemap, content structure, features and development scope.',
  },
  {
    number: '03',
    title: 'Design',
    note: 'Establish the visual direction, layouts and user experience.',
  },
  {
    number: '04',
    title: 'Development',
    note: 'Build the website and implement the required functionality.',
  },
  {
    number: '05',
    title: 'Testing & Launch',
    note: 'Test responsiveness, navigation, functionality and deployment requirements.',
  },
  {
    number: '06',
    title: 'Ongoing Support',
    note: 'Provide maintenance, updates and improvements according to the agreed scope.',
  },
] as const;

export const WEB_TECH_CATEGORIES = [
  {
    number: '01',
    category: 'Frontend Development',
    detail: 'Examples include React, JavaScript, HTML and CSS when suited to the interface requirements.',
  },
  {
    number: '02',
    category: 'Backend Development',
    detail: 'Examples include Node.js and Express when custom server-side logic or workflows are required.',
  },
  {
    number: '03',
    category: 'Database Integration',
    detail: 'MongoDB and other suitable database solutions selected around data structure and usage.',
  },
  {
    number: '04',
    category: 'API Integration',
    detail: 'Connecting third-party tools, forms, payment workflows and internal endpoints where needed.',
  },
  {
    number: '05',
    category: 'Authentication & Security',
    detail: 'Access control, input validation and careful configuration aligned with the application scope.',
  },
  {
    number: '06',
    category: 'Hosting & Deployment',
    detail: 'Vercel and other suitable deployment platforms chosen for reliability and maintainability.',
  },
  {
    number: '07',
    category: 'Performance Optimisation',
    detail: 'Asset sizing, clean rendering paths and caching considerations for smooth everyday browsing.',
  },
] as const;

export const WEB_EXPECTATIONS = [
  'Requirement-based planning.',
  'Responsive website development.',
  'Structured and maintainable implementation.',
  'Appropriate functionality and integrations.',
  'Testing before deployment.',
  'Deployment assistance.',
  'Optional ongoing maintenance and support.',
] as const;

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const WEB_FAQS: FaqEntry[] = [
  {
    id: 'cost',
    question: 'How much does website development cost?',
    answer:
      'The cost depends on the website type, design requirements, functionality, integrations and overall project scope. Contact us to discuss your requirements and receive a suitable quotation.',
  },
  {
    id: 'timeline',
    question: 'How long does it take to develop a website?',
    answer:
      'The timeline depends on the complexity, content availability and required functionality. A project timeline can be discussed after understanding the requirements.',
  },
  {
    id: 'mobile',
    question: 'Will my website work on mobile devices?',
    answer:
      'Yes. Responsive design is considered during development so the website can adapt to different screen sizes.',
  },
  {
    id: 'redesign',
    question: 'Can you redesign my existing website?',
    answer:
      "Yes. We can discuss improvements to your existing website's design, structure, functionality and overall user experience.",
  },
  {
    id: 'hosting',
    question: 'Can you help with domain and hosting?',
    answer:
      'Yes. We can assist with suitable domain and hosting arrangements according to your project requirements.',
  },
  {
    id: 'maintenance',
    question: 'Do you provide website maintenance?',
    answer:
      'Yes. Maintenance and technical support can be discussed as part of a separate or agreed ongoing service arrangement.',
  },
  {
    id: 'updates',
    question: 'Can I update my website after launch?',
    answer:
      'Yes. Depending on the website architecture, suitable content management or administrative functionality can be implemented.',
  },
  {
    id: 'seo',
    question: 'Will my website be SEO-friendly?',
    answer:
      'We can implement foundational SEO practices such as semantic structure, metadata and technical optimisation. Search ranking results cannot be guaranteed.',
  },
];
