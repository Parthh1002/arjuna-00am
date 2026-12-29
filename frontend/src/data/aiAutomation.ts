import type { AboutPhilosophyItem } from './brand';
import type { FaqEntry } from './webDevelopment';

export interface AiOffering {
  number: string;
  key: 'chatbots' | 'automation' | 'integration' | 'rag' | 'analytics' | 'platforms';
  title: string;
  description: string;
  capabilities: readonly string[];
  tone: 'light' | 'surface';
}

export const AI_OFFERINGS: AiOffering[] = [
  {
    number: '01',
    key: 'chatbots',
    title: 'AI Chatbots & Intelligent Assistants',
    description:
      'Develop AI-powered conversational assistants that help businesses interact with users, answer relevant questions and provide information through intelligent interfaces.',
    capabilities: [
      'Website AI chatbots.',
      'Customer support assistants.',
      'Business information assistants.',
      'AI-powered question answering.',
      'Context-aware conversations.',
      'Knowledge-based response systems.',
    ],
    tone: 'surface',
  },
  {
    number: '02',
    key: 'automation',
    title: 'Business Process Automation',
    description:
      'Simplify repetitive business operations through structured automation workflows.',
    capabilities: [
      'Automated data entry workflows.',
      'Form submission processing.',
      'Email and notification automation.',
      'Document processing workflows.',
      'Repetitive task automation.',
      'System-to-system workflow integration.',
    ],
    tone: 'light',
  },
  {
    number: '03',
    key: 'integration',
    title: 'AI Integration & Custom AI Solutions',
    description:
      'Integrate suitable AI capabilities into existing applications and business platforms.',
    capabilities: [
      'AI API integration.',
      'LLM-powered application features.',
      'Intelligent content generation.',
      'AI-powered information processing.',
      'Custom AI functionality.',
      'AI-assisted business tools.',
    ],
    tone: 'surface',
  },
  {
    number: '04',
    key: 'rag',
    title: 'RAG & Knowledge-Based AI Systems',
    description:
      'Build AI-powered systems that retrieve relevant information from approved knowledge sources and use it to generate context-aware responses.',
    capabilities: [
      'Document-based question answering.',
      'Internal knowledge assistants.',
      'PDF and document information retrieval.',
      'Retrieval-Augmented Generation (RAG).',
      'Semantic search.',
      'Knowledge-base integration.',
    ],
    tone: 'light',
  },
  {
    number: '05',
    key: 'analytics',
    title: 'AI-Powered Data Processing & Analytics',
    description:
      'Explore intelligent approaches to processing business information and extracting useful insights from structured and unstructured data.',
    capabilities: [
      'Automated data processing.',
      'Data classification.',
      'Information extraction.',
      'Predictive analysis where appropriate.',
      'Intelligent reporting.',
      'AI-assisted decision support.',
    ],
    tone: 'surface',
  },
  {
    number: '06',
    key: 'platforms',
    title: 'Custom AI Applications & Intelligent Platforms',
    description:
      'Develop specialised AI-powered applications based on individual business requirements.',
    capabilities: [
      'AI-powered web applications.',
      'Intelligent management platforms.',
      'Automated document systems.',
      'Custom machine learning applications.',
      'AI-assisted business dashboards.',
      'Application-specific intelligent workflows.',
    ],
    tone: 'light',
  },
];

export const AI_BUSINESS_HELP = [
  {
    number: '01',
    title: 'Intelligent Customer Support',
    description:
      'Help businesses handle common customer questions through AI-powered assistants and structured knowledge sources.',
  },
  {
    number: '02',
    title: 'Workflow Automation',
    description:
      'Reduce repetitive manual operations by connecting suitable tools, applications and automated workflows.',
  },
  {
    number: '03',
    title: 'Document Intelligence',
    description:
      'Extract, organise and retrieve relevant information from documents and business records.',
  },
  {
    number: '04',
    title: 'Data-Driven Insights',
    description:
      'Use appropriate data processing and analytical techniques to help businesses understand their information.',
  },
  {
    number: '05',
    title: 'Intelligent Business Applications',
    description:
      'Integrate AI-powered capabilities into applications to support specific operational and user requirements.',
  },
] as const;

export const AI_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understand',
    note: 'Understand the business problem, existing workflow, objectives and expected outcomes.',
  },
  {
    number: '02',
    title: 'Analyse',
    note: 'Identify suitable opportunities for AI integration and automation.',
  },
  {
    number: '03',
    title: 'Plan',
    note: 'Define the solution architecture, functionality, data requirements and technical approach.',
  },
  {
    number: '04',
    title: 'Develop',
    note: 'Build the required AI functionality, application interfaces, backend services and integrations.',
  },
  {
    number: '05',
    title: 'Test & Validate',
    note: 'Evaluate functionality, response quality, workflow behaviour and identified limitations.',
  },
  {
    number: '06',
    title: 'Deploy & Improve',
    note: 'Assist with deployment, monitoring, maintenance and improvements according to the agreed scope.',
  },
] as const;

export const AI_TECH_CATEGORIES = [
  {
    number: '01',
    category: 'Artificial Intelligence & Machine Learning',
    examples: 'Python, Scikit-learn, TensorFlow, PyTorch.',
  },
  {
    number: '02',
    category: 'Large Language Models (LLMs)',
    examples: 'OpenAI API, other suitable LLM APIs and embedding models.',
  },
  {
    number: '03',
    category: 'Retrieval-Augmented Generation (RAG)',
    examples: 'LangChain where appropriate, document pipelines and semantic retrieval.',
  },
  {
    number: '04',
    category: 'Backend & API Development',
    examples: 'FastAPI, Node.js, Express and REST APIs.',
  },
  {
    number: '05',
    category: 'Database & Vector Search Integration',
    examples: 'MongoDB, PostgreSQL and vector databases where required.',
  },
  {
    number: '06',
    category: 'Workflow Automation',
    examples: 'Suitable workflow automation tools and custom webhook integrations.',
  },
  {
    number: '07',
    category: 'Data Processing & Analytics',
    examples: 'Structured parsing, extraction pipelines and intelligent reporting layers.',
  },
  {
    number: '08',
    category: 'Cloud Services & Deployment',
    examples: 'Vercel and suitable cloud deployment platforms selected per workload.',
  },
] as const;

export const AI_AUDIENCES = [
  'Small and medium businesses.',
  'Startups and entrepreneurs.',
  'Educational institutions.',
  'Healthcare businesses.',
  'Retail and e-commerce businesses.',
  'Financial and professional service providers.',
  'Real estate businesses.',
  'Manufacturing and operational businesses.',
  'Organisations managing repetitive workflows.',
] as const;

export const RESPONSIBLE_AI_ITEMS = [
  {
    number: '01',
    title: 'Data Privacy Considerations',
    description:
      'Consider appropriate data handling, access controls and privacy requirements when designing AI solutions.',
  },
  {
    number: '02',
    title: 'Human Oversight',
    description:
      'Keep suitable human review and intervention mechanisms for workflows where automated decisions require supervision.',
  },
  {
    number: '03',
    title: 'Output Validation',
    description:
      'Consider testing AI-generated outputs, handling uncertainty and reducing incorrect or misleading responses.',
  },
  {
    number: '04',
    title: 'Secure Integration',
    description:
      'Apply appropriate authentication, permissions and security practices when connecting AI systems with business applications and data sources.',
  },
] as const;

export const AI_WHY_ITEMS: AboutPhilosophyItem[] = [
  {
    number: '01',
    title: 'Problem-First Approach',
    description:
      'We focus on understanding the business challenge before recommending an AI solution.',
    iconKey: 'design',
  },
  {
    number: '02',
    title: 'Practical Implementation',
    description:
      'We prioritise useful functionality and realistic applications over unnecessary complexity.',
    iconKey: 'engineering',
  },
  {
    number: '03',
    title: 'Connected Technology',
    description:
      'We bring AI models, applications, APIs and business workflows together according to project requirements.',
    iconKey: 'execution',
  },
  {
    number: '04',
    title: 'Continuous Improvement',
    description:
      'We consider testing, maintenance and future improvements throughout the solution lifecycle.',
    iconKey: 'support',
  },
];

export const AI_EXPECTATIONS = [
  'Requirement-based solution planning.',
  'AI feasibility assessment.',
  'Suitable technology selection.',
  'Custom AI functionality.',
  'API and application integration.',
  'Workflow automation implementation.',
  'Testing and validation.',
  'Deployment assistance.',
  'Optional ongoing maintenance and technical support.',
] as const;

export const AI_FAQS: FaqEntry[] = [
  {
    id: 'services',
    question: 'What AI services does ARJUNA 00AM provide?',
    answer:
      'We explore AI chatbots, intelligent assistants, business process automation, RAG-based systems, AI integrations, data processing and custom AI applications according to project requirements.',
  },
  {
    id: 'chatbot',
    question: 'Can you build an AI chatbot for my business website?',
    answer:
      'Yes. We can develop AI-powered website assistants based on your business information, knowledge sources and expected functionality.',
  },
  {
    id: 'rag',
    question: 'What is RAG and how can it help my business?',
    answer:
      'Retrieval-Augmented Generation (RAG) allows an AI system to retrieve relevant information from connected knowledge sources before generating a response. It can be useful for document assistants, internal knowledge systems and business information retrieval.',
  },
  {
    id: 'repetitive',
    question: 'Can you automate repetitive tasks in my business?',
    answer:
      'Yes. We can analyse your existing workflows and explore suitable automation solutions for repetitive operations, data processing and system integrations.',
  },
  {
    id: 'integrate-existing',
    question: 'Can you integrate AI into my existing website or application?',
    answer:
      'Yes. Suitable AI functionality can be integrated into existing applications through APIs and backend services, depending on the current architecture and project requirements.',
  },
  {
    id: 'own-model',
    question: 'Do I need my own AI model?',
    answer:
      'Not necessarily. Many solutions can use suitable existing AI models and APIs. Custom model development or fine-tuning can be considered when the project requires it.',
  },
  {
    id: 'cost',
    question: 'How much does AI development cost?',
    answer:
      "The cost depends on the solution's complexity, AI model selection, data requirements, integrations, infrastructure and development scope. Contact us to discuss your requirements and receive a suitable quotation.",
  },
  {
    id: 'timeline',
    question: 'How long does an AI project take?',
    answer:
      'The timeline depends on the functionality, complexity, integrations and availability of required data. We can discuss a realistic timeline after understanding the project.',
  },
  {
    id: 'data-security',
    question: 'Is my business data secure when using AI?',
    answer:
      'Data security depends on the selected architecture, AI provider, integrations and data-handling practices. We consider appropriate security and privacy requirements while planning each solution.',
  },
  {
    id: 'maintenance',
    question: 'Do you provide maintenance after deployment?',
    answer:
      'Yes. Maintenance, technical support, monitoring and improvements can be discussed as part of an agreed ongoing service arrangement.',
  },
];
