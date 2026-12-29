import type { AboutPhilosophyItem } from './brand';
import type { FaqEntry } from './webDevelopment';

export interface AppOffering {
  number: string;
  title: string;
  description: string;
  deliverables: readonly string[];
  note?: string;
}

export const APP_OFFERINGS: AppOffering[] = [
  {
    number: '01',
    title: 'Android Application Development',
    description:
      'Develop Android application solutions designed around specific business requirements, functionality and user needs.',
    deliverables: [
      'Android application interfaces.',
      'User registration and login.',
      'API integration.',
      'Data-driven functionality.',
      'Application testing and deployment assistance.',
    ],
  },
  {
    number: '02',
    title: 'Mobile Application Solutions',
    description:
      'Build mobile-focused application experiences with intuitive interfaces and practical functionality.',
    deliverables: [
      'Mobile-first application design.',
      'Application navigation and user flows.',
      'Responsive interface implementation.',
      'Backend connectivity.',
      'Feature integration.',
    ],
  },
  {
    number: '03',
    title: 'Custom Business Applications',
    description:
      'Develop applications around specific operational requirements and business workflows.',
    deliverables: [
      'Business management applications.',
      'Internal workflow systems.',
      'Data management interfaces.',
      'Custom functionality.',
      'Role-based access where required.',
    ],
  },
  {
    number: '04',
    title: 'Application UI Implementation',
    description:
      'Transform application concepts and interface designs into functional digital experiences.',
    deliverables: [
      'Interface development.',
      'Component implementation.',
      'Navigation systems.',
      'Form and input handling.',
      'Interactive elements.',
    ],
  },
  {
    number: '05',
    title: 'API & Backend Integration',
    description:
      'Connect applications with suitable backend services and external systems.',
    deliverables: [
      'REST API integration.',
      'Authentication integration.',
      'Database connectivity.',
      'Data exchange.',
      'Third-party service integration.',
    ],
  },
  {
    number: '06',
    title: 'Play Store Publishing Assistance',
    description:
      'Assist with the technical preparation and publishing process for eligible Android applications.',
    deliverables: [
      'Application build preparation.',
      'App listing assistance.',
      'Store asset preparation.',
      'Release configuration assistance.',
      'Publishing guidance.',
    ],
    note: "Publishing is subject to Google's policies and review requirements; approval cannot be guaranteed.",
  },
];

export const APP_FEATURES = [
  {
    number: '01',
    title: 'User Authentication',
    description: 'Login, registration and suitable account management functionality.',
  },
  {
    number: '02',
    title: 'Database Integration',
    description: 'Structured data storage and retrieval according to project requirements.',
  },
  {
    number: '03',
    title: 'API Connectivity',
    description: 'Integration with backend services and third-party APIs.',
  },
  {
    number: '04',
    title: 'User-Friendly Interfaces',
    description: 'Clear navigation, intuitive interactions and consistent UI components.',
  },
  {
    number: '05',
    title: 'Admin & Management Panels',
    description: 'Suitable interfaces for managing users, content and application data.',
  },
  {
    number: '06',
    title: 'Notifications & Communication',
    description: 'Notification and communication integrations where required.',
  },
  {
    number: '07',
    title: 'Role-Based Access',
    description: 'Different access permissions for users, administrators and other roles where applicable.',
  },
  {
    number: '08',
    title: 'Security Considerations',
    description: 'Appropriate authentication, data handling and security practices based on the project.',
  },
] as const;

export const APP_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understand',
    note: 'Discuss the application idea, target users, business goals and required functionality.',
  },
  {
    number: '02',
    title: 'Plan',
    note: 'Define features, user journeys, application structure and technical requirements.',
  },
  {
    number: '03',
    title: 'Design',
    note: 'Plan the interface, navigation and overall user experience.',
  },
  {
    number: '04',
    title: 'Develop',
    note: 'Implement frontend functionality, backend services and necessary integrations.',
  },
  {
    number: '05',
    title: 'Test & Deploy',
    note: 'Test important functionality, resolve identified issues and assist with deployment.',
  },
  {
    number: '06',
    title: 'Improve & Maintain',
    note: 'Provide updates, maintenance and additional improvements according to the agreed scope.',
  },
] as const;

export const APP_TECH_CATEGORIES = [
  {
    number: '01',
    category: 'Frontend & Interface Development',
    detail: 'Structured component-driven UI implementation, including React and JavaScript where suitable.',
  },
  {
    number: '02',
    category: 'Mobile Application Development',
    detail: 'Suitable Android development technologies selected around the target devices and functionality.',
  },
  {
    number: '03',
    category: 'Backend & API Development',
    detail: 'Node.js, Express and REST APIs when custom server-side business logic is required.',
  },
  {
    number: '04',
    category: 'Database Integration',
    detail: 'MongoDB and other suitable database solutions structured around actual application data.',
  },
  {
    number: '05',
    category: 'Authentication & Access Management',
    detail: 'Account flows, session handling and role-based permissions tailored to project requirements.',
  },
  {
    number: '06',
    category: 'Cloud Services & Deployment',
    detail: 'Appropriate hosting, build configuration and release workflows for reliable operation.',
  },
  {
    number: '07',
    category: 'Testing & Maintenance',
    detail: 'Core flow verification, bug fixing and ongoing updates aligned with the agreed scope.',
  },
] as const;

export const APP_AUDIENCES = [
  'Startups and entrepreneurs.',
  'Educational institutions.',
  'Retail businesses.',
  'Healthcare businesses.',
  'Service-based businesses.',
  'Small and medium enterprises.',
  'Organisations with internal workflow requirements.',
] as const;

export const APP_WHY_ITEMS: AboutPhilosophyItem[] = [
  {
    number: '01',
    title: 'Purpose-Driven Development',
    description:
      'We focus on understanding the problem before deciding what to build.',
    iconKey: 'design',
  },
  {
    number: '02',
    title: 'User-Centred Experiences',
    description:
      'We consider usability, clarity and the needs of the people using the application.',
    iconKey: 'engineering',
  },
  {
    number: '03',
    title: 'Connected Functionality',
    description:
      'We bring interfaces, backend systems and integrations together according to project requirements.',
    iconKey: 'execution',
  },
  {
    number: '04',
    title: 'Support Beyond Delivery',
    description:
      'We consider maintenance, updates and future improvements as part of the application lifecycle.',
    iconKey: 'support',
  },
];

export const APP_EXPECTATIONS = [
  'Requirement-based planning.',
  'Application feature definition.',
  'User interface implementation.',
  'Backend and API integration where required.',
  'Functional testing.',
  'Deployment assistance.',
  'Play Store publishing assistance for eligible Android projects.',
  'Optional maintenance and technical support.',
] as const;

export const APP_FAQS: FaqEntry[] = [
  {
    id: 'types',
    question: 'What type of applications do you develop?',
    answer:
      'We work on Android applications, mobile-focused solutions and custom business applications according to project requirements.',
  },
  {
    id: 'idea',
    question: 'Can you develop an application for my business idea?',
    answer:
      'Yes. We can discuss your concept, requirements and expected functionality to determine an appropriate development approach.',
  },
  {
    id: 'database',
    question: 'Can you integrate a database into my application?',
    answer:
      "Yes. Database integration can be implemented according to the application's data structure and technical requirements.",
  },
  {
    id: 'apis',
    question: 'Can you connect my application to APIs?',
    answer:
      'Yes. We can integrate suitable APIs and backend services depending on the application’s functionality.',
  },
  {
    id: 'playstore',
    question: 'Can you help publish an Android app on Google Play Store?',
    answer:
      "Yes. We can provide technical publishing assistance. Final approval depends on Google's policies and review process.",
  },
  {
    id: 'cost',
    question: 'How much does application development cost?',
    answer:
      'Pricing depends on the features, complexity, design, backend requirements and integrations. Contact us to discuss your application and receive a suitable quotation.',
  },
  {
    id: 'timeline',
    question: 'How long does application development take?',
    answer:
      'The development timeline depends on project complexity, functionality and the agreed scope. We discuss timelines after understanding the requirements.',
  },
  {
    id: 'maintenance',
    question: 'Do you provide application maintenance?',
    answer:
      'Yes. Maintenance, updates, bug fixing and technical support can be discussed as ongoing services.',
  },
  {
    id: 'future-features',
    question: 'Can I add new features after the application is launched?',
    answer:
      'Yes. Additional functionality and improvements can be planned and implemented as separate development requirements.',
  },
];
