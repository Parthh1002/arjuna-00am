import type { FaqEntry } from './webDevelopment';

export const SERVICE_OPTIONS = [
  'Website Development',
  'Application Development',
  'AI & Business Automation',
  'UI/UX Design',
  'Digital Marketing',
  'SEO Services',
  'Graphic Design & Branding',
  'Other',
] as const;

export const BUDGET_OPTIONS = [
  'Not decided yet',
  'Below ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  'Above ₹1,00,000',
] as const;

export const ENQUIRY_STEPS = [
  {
    number: '01',
    title: 'You Reach Out',
    description:
      'Share your idea, project requirements or business challenge.',
  },
  {
    number: '02',
    title: 'We Understand',
    description:
      'We review your enquiry and understand your goals and expectations.',
  },
  {
    number: '03',
    title: "Let's Discuss",
    description:
      'We connect to discuss the next steps and possible solutions.',
  },
] as const;

export interface ContactServiceTile {
  id: string;
  title: string;
  description: string;
  /** Live existing route when available; otherwise pre-selects the enquiry form option. */
  href?: string;
  formOption?: (typeof SERVICE_OPTIONS)[number];
  iconKey:
    | 'web'
    | 'app'
    | 'ai'
    | 'uiux'
    | 'marketing'
    | 'seo'
    | 'branding';
}

export const CONTACT_SERVICE_TILES: ContactServiceTile[] = [
  {
    id: 'web',
    title: 'Web Development',
    description: 'Corporate sites, landing pages, e-commerce and custom web apps.',
    href: '/services/web-development',
    iconKey: 'web',
  },
  {
    id: 'app',
    title: 'Application Development',
    description: 'Android applications, mobile solutions and custom software.',
    href: '/services/application-development',
    iconKey: 'app',
  },
  {
    id: 'ai',
    title: 'AI & Business Automation',
    description: 'Intelligent integrations and streamlined workflow automation.',
    href: '/services/ai-business-automation',
    iconKey: 'ai',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description: 'Thoughtful interfaces, user journeys and clean design systems.',
    formOption: 'UI/UX Design',
    iconKey: 'uiux',
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    description: 'Content planning, campaign creatives and digital presence support.',
    formOption: 'Digital Marketing',
    iconKey: 'marketing',
  },
  {
    id: 'seo',
    title: 'SEO Services',
    description: 'Technical, on-page, local SEO and structured search reporting.',
    href: '/services/seo',
    iconKey: 'seo',
  },
  {
    id: 'branding',
    title: 'Graphic Design & Branding',
    description: 'Logo systems, visual identities, print and packaging design.',
    href: '/services/graphic-design-branding',
    iconKey: 'branding',
  },
];

export const TRUST_VALUES = [
  {
    number: '01',
    title: "Understanding the client's actual requirements.",
    description: 'Listening carefully before proposing tools, features or budgets.',
  },
  {
    number: '02',
    title: 'Clear project communication.',
    description: 'Honest updates, plain language and straightforward expectations.',
  },
  {
    number: '03',
    title: 'Thoughtful planning.',
    description: 'Defining scope and structure cleanly before development begins.',
  },
  {
    number: '04',
    title: 'Practical digital solutions.',
    description: 'Technology and design choices grounded in real operational use.',
  },
  {
    number: '05',
    title: 'Quality-focused execution.',
    description: 'Careful attention to responsiveness, clarity and maintainability.',
  },
] as const;

export const CONTACT_FAQS: FaqEntry[] = [
  {
    id: 'start',
    question: 'How can I start a project with ARJUNA 00AM?',
    answer:
      'Use the enquiry form on this page, send an email to arjuna00am@gmail.com, or message directly on WhatsApp (+91 88660 77505) with a brief outline of what you are planning.',
  },
  {
    id: 'info',
    question: 'What information should I include in my enquiry?',
    answer:
      'A short overview of your business, what you want to build or improve, any key features or deliverables you have in mind, and an approximate budget range if decided are all helpful starting points.',
  },
  {
    id: 'services',
    question: 'Which services do you offer?',
    answer:
      'ARJUNA 00AM covers web development, application development, AI & business automation, SEO services, social media management, graphic design & branding, and ongoing website/application maintenance.',
  },
  {
    id: 'whatsapp',
    question: 'Can I contact you through WhatsApp?',
    answer:
      'Yes. You can message directly at +91 88660 77505 using any WhatsApp link on this page for a direct conversation.',
  },
  {
    id: 'startups',
    question: 'Do you work with startups and small businesses?',
    answer:
      'Yes. We work with startups, entrepreneurs, small and medium businesses, educational institutions, professional service providers and growing brands.',
  },
  {
    id: 'custom',
    question: 'Can I discuss a custom project requirement?',
    answer:
      'Yes. If your requirement spans multiple services or falls outside standard categories, choose "Other" in the form or explain your goals directly via email or WhatsApp.',
  },
  {
    id: 'estimate',
    question: 'How do I get a project estimate?',
    answer:
      'Project estimates are prepared after reviewing your scope, required functionality, design complexity and integrations. Share your details so we can discuss a suitable quotation.',
  },
  {
    id: 'after-submit',
    question: 'What happens after submitting the contact form?',
    answer:
      'Once your enquiry is received, we review the details you shared, understand your objectives and follow up to discuss next steps and possible approaches. If online form delivery is not yet enabled, the page lets you send the exact validated details directly via email or WhatsApp.',
  },
];
