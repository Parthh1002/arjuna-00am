import type { IndustryItem } from './brand';
import type { FaqEntry } from './webDevelopment';

export interface CapabilityArea {
  number: string;
  key: 'websites' | 'webapps' | 'mobile' | 'ai' | 'uiux' | 'growth' | 'branding';
  title: string;
  description: string;
  href: string;
}

export const CAPABILITY_AREAS: CapabilityArea[] = [
  {
    number: '01',
    key: 'websites',
    title: 'Business Websites',
    description:
      'Modern, responsive websites designed around business goals and user experience.',
    href: '/services/web-development',
  },
  {
    number: '02',
    key: 'webapps',
    title: 'Web Applications',
    description:
      'Functional web-based platforms built around specific workflows and requirements.',
    href: '/services/web-development',
  },
  {
    number: '03',
    key: 'mobile',
    title: 'Mobile Applications',
    description:
      'Application experiences designed to connect businesses with their users.',
    href: '/services/application-development',
  },
  {
    number: '04',
    key: 'ai',
    title: 'AI-Powered Solutions',
    description:
      'AI integrations and automation concepts that address practical business needs.',
    href: '/services/ai-business-automation',
  },
  {
    number: '05',
    key: 'uiux',
    title: 'UI/UX Experiences',
    description:
      'Thoughtful interface and experience design focused on clarity and usability.',
    href: '/services/graphic-design-branding',
  },
  {
    number: '06',
    key: 'growth',
    title: 'Digital Growth Solutions',
    description:
      'SEO, digital marketing and online visibility strategies.',
    href: '/services/seo',
  },
  {
    number: '07',
    key: 'branding',
    title: 'Brand Identity & Visual Design',
    description:
      'Creative visual systems that help businesses communicate consistently.',
    href: '/services/graphic-design-branding',
  },
];

export const CAPABILITY_PHILOSOPHY = [
  {
    number: '01',
    title: 'Understand before building.',
    description:
      'Every meaningful digital decision begins with clear context—goals, constraints and audience needs.',
  },
  {
    number: '02',
    title: 'Design with purpose.',
    description:
      'Layout, typography and interaction exist to clarify information and support usability.',
  },
  {
    number: '03',
    title: 'Choose technology thoughtfully.',
    description:
      'Tools and frameworks follow the problem being solved rather than fleeting trends.',
  },
  {
    number: '04',
    title: 'Keep user experience at the centre.',
    description:
      'Responsive structure, readable copy and intuitive navigation make digital products dependable.',
  },
  {
    number: '05',
    title: 'Focus on real business requirements.',
    description:
      'Practical functionality matters more than unnecessary visual complexity.',
  },
  {
    number: '06',
    title: 'Refine every important detail.',
    description:
      'Consistency, spacing, accessibility and polish elevate good work into trustworthy work.',
  },
] as const;

export const CAPABILITY_PROCESS = [
  {
    number: '01',
    title: 'Discovery',
    note: "Understand the client's business, audience, requirements and objectives.",
  },
  {
    number: '02',
    title: 'Research & Planning',
    note: 'Explore the problem, identify opportunities and define the project direction.',
  },
  {
    number: '03',
    title: 'Strategy & Design',
    note: 'Plan the user journey, structure, functionality and visual experience.',
  },
  {
    number: '04',
    title: 'Development',
    note: 'Build the solution using appropriate technologies and development practices.',
  },
  {
    number: '05',
    title: 'Testing & Refinement',
    note: 'Review usability, functionality, responsiveness and quality.',
  },
  {
    number: '06',
    title: 'Delivery',
    note: 'Prepare the final deliverables and hand over the completed solution according to the agreed scope.',
  },
] as const;

export const TECH_CAPABILITY_GROUPS = [
  {
    number: '01',
    category: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    number: '02',
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'APIs'],
  },
  {
    number: '03',
    category: 'AI & Data',
    items: [
      'Python',
      'AI integrations',
      'Machine learning solutions',
      'Data-driven applications',
    ],
  },
  {
    number: '04',
    category: 'Design',
    items: [
      'UI/UX',
      'Responsive design',
      'Brand identity',
      'Visual communication',
    ],
  },
] as const;

export const CAPABILITY_INDUSTRIES: IndustryItem[] = [
  { id: 'education', name: 'Education', iconKey: 'education' },
  { id: 'healthcare', name: 'Healthcare', iconKey: 'healthcare' },
  { id: 'retail', name: 'Retail & E-commerce', iconKey: 'retail' },
  { id: 'professional', name: 'Professional Services', iconKey: 'professional' },
  { id: 'startups', name: 'Startups', iconKey: 'startups' },
  { id: 'local', name: 'Local Businesses', iconKey: 'realestate' },
  { id: 'hospitality', name: 'Hospitality', iconKey: 'hospitality' },
];

export const WHY_WORK_WITH_ITEMS = [
  {
    number: '01',
    title: 'Direct communication.',
    description: 'Clear conversations directly with the person building your solution.',
  },
  {
    number: '02',
    title: 'Business-focused thinking.',
    description: 'Solutions framed around practical objectives instead of surface aesthetics alone.',
  },
  {
    number: '03',
    title: 'Custom solutions.',
    description: 'Structured around what your project actually needs rather than rigid templates.',
  },
  {
    number: '04',
    title: 'Attention to detail.',
    description: 'Careful typography, alignment, responsiveness and maintainable code quality.',
  },
  {
    number: '05',
    title: 'Design and development under one roof.',
    description: 'Visual direction and engineering coordinated together from start to handover.',
  },
  {
    number: '06',
    title: 'Thoughtful technology choices.',
    description: 'Selecting practical, maintainable stacks suited to the agreed project scope.',
  },
  {
    number: '07',
    title: 'Collaborative working approach.',
    description: 'Transparent checkpoints so decisions stay aligned throughout the build.',
  },
] as const;

export const ENGAGEMENT_STEPS = [
  {
    number: '01',
    title: 'Share Your Idea',
    description: 'Tell us about your business and what you want to build.',
  },
  {
    number: '02',
    title: 'Discuss Requirements',
    description: 'We understand the scope, expectations and objectives.',
  },
  {
    number: '03',
    title: 'Define the Approach',
    description:
      'We discuss possible solutions, timelines and project requirements.',
  },
  {
    number: '04',
    title: 'Begin the Project',
    description:
      'Once the scope and terms are agreed, the project can begin.',
  },
] as const;

export const CAPABILITIES_FAQS: FaqEntry[] = [
  {
    id: 'services',
    question: 'What services does ARJUNA 00AM provide?',
    answer:
      'ARJUNA 00AM offers business websites, web applications, mobile application development, AI & business automation, SEO services, social media management, graphic design & branding, and ongoing technical maintenance.',
  },
  {
    id: 'from-scratch',
    question: 'Can you build a website from scratch?',
    answer:
      'Yes. Websites can be planned, designed and developed from the ground up according to your business goals, content structure and functional requirements.',
  },
  {
    id: 'startups',
    question: 'Do you work with startups and small businesses?',
    answer:
      'Yes. We aim to support startups, entrepreneurs, small and medium businesses, educational institutions, local businesses and professional service providers.',
  },
  {
    id: 'custom',
    question: 'Can I request a custom digital solution?',
    answer:
      'Yes. Custom requirements spanning websites, web portals, mobile apps, workflows or AI integrations can be scoped based on your specific needs.',
  },
  {
    id: 'design-and-dev',
    question: 'Do you provide both design and development?',
    answer:
      'Yes. Interface direction, visual systems, responsive implementation and backend integration can be coordinated together under one workflow.',
  },
  {
    id: 'ai-workflow',
    question: 'Can you integrate AI into a business workflow?',
    answer:
      'Yes. Where practical, AI APIs, assistants, retrieval systems and workflow automations can be explored around repetitive tasks and structured information needs.',
  },
  {
    id: 'discussion',
    question: 'How does the project discussion process work?',
    answer:
      'You share your idea and context, we discuss the practical requirements and scope, then outline a suitable technical and creative approach before any project begins.',
  },
  {
    id: 'estimate',
    question: 'How can I request a project estimate?',
    answer:
      'Send your project details through the Contact page, email arjuna00am@gmail.com, or message on WhatsApp (+91 88660 77505) so a scope-based quotation can be discussed.',
  },
];
