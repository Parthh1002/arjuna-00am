import type { FaqEntry } from './webDevelopment';

export interface BrandingServiceCard {
  letter: string;
  key: 'logo' | 'identity' | 'social' | 'marketing' | 'print' | 'packaging';
  title: string;
  description: string;
  items: readonly string[];
}

export const BRANDING_SERVICES: BrandingServiceCard[] = [
  {
    letter: 'A',
    key: 'logo',
    title: 'Logo Design',
    description:
      'Distinctive, versatile brand marks constructed with proportion, clarity and practical usability across media.',
    items: [
      'Custom logo concepts',
      'Brand symbol development',
      'Typography-based logos',
      'Logo variations',
      'Brand-ready logo exports',
    ],
  },
  {
    letter: 'B',
    key: 'identity',
    title: 'Brand Identity Design',
    description:
      'Cohesive visual systems that turn a standalone mark into a recognisable and consistent brand presence.',
    items: [
      'Brand color systems',
      'Typography selection',
      'Visual identity guidelines',
      'Brand consistency systems',
      'Supporting graphic elements',
    ],
  },
  {
    letter: 'C',
    key: 'social',
    title: 'Social Media Graphics',
    description:
      'Structured visual assets built to keep social feeds cohesive, readable and unmistakably aligned with your brand.',
    items: [
      'Instagram post designs',
      'Story and carousel designs',
      'Promotional creatives',
      'Campaign graphics',
      'Social media templates',
    ],
  },
  {
    letter: 'D',
    key: 'marketing',
    title: 'Marketing & Advertising Design',
    description:
      'Clear, well-composed campaign visuals that communicate offers and brand messaging without visual noise.',
    items: [
      'Digital advertising creatives',
      'Promotional banners',
      'Campaign visuals',
      'Website advertising graphics',
      'Marketing materials',
    ],
  },
  {
    letter: 'E',
    key: 'print',
    title: 'Print & Business Design',
    description:
      'Tangible business stationery and collateral prepared with careful grid hierarchy and print-ready precision.',
    items: [
      'Business cards',
      'Brochures',
      'Flyers',
      'Posters',
      'Stationery design',
    ],
  },
  {
    letter: 'F',
    key: 'packaging',
    title: 'Packaging & Creative Design',
    description:
      'Thoughtful packaging directions and custom product visuals that elevate presentation at every touchpoint.',
    items: [
      'Packaging concepts',
      'Product labels',
      'Product presentation graphics',
      'Custom visual assets',
      'Creative brand applications',
    ],
  },
];

export const BRANDING_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    note: 'Understand the business, audience, personality and design requirements.',
  },
  {
    number: '02',
    title: 'Research',
    note: 'Explore the industry, competitors, design direction and creative opportunities.',
  },
  {
    number: '03',
    title: 'Conceptualise',
    note: 'Develop creative concepts, visual directions and initial design ideas.',
  },
  {
    number: '04',
    title: 'Design',
    note: 'Create and refine the selected visual direction.',
  },
  {
    number: '05',
    title: 'Review',
    note: 'Collect feedback and make agreed refinements.',
  },
  {
    number: '06',
    title: 'Deliver',
    note: 'Prepare and deliver final design assets in appropriate formats.',
  },
] as const;

export const BRANDING_PHILOSOPHY = [
  {
    number: '01',
    title: 'Simplicity with purpose',
    description:
      'Every shape, colour and typographic choice earns its place—stripping back distraction so the core message stays unmistakable.',
  },
  {
    number: '02',
    title: 'Consistency across platforms',
    description:
      'Cohesive rules allow your brand to feel familiar whether seen on a phone screen, a website header or a printed business card.',
  },
  {
    number: '03',
    title: 'Clear visual communication',
    description:
      'Good design guides attention effortlessly, helping people grasp who you are and what matters within seconds.',
  },
  {
    number: '04',
    title: 'Creativity with strategy',
    description:
      'Visual originality works strongest when grounded in clear positioning, context and business intent.',
  },
  {
    number: '05',
    title: 'Attention to detail',
    description:
      'Spacing, alignment, optical balance and export quality separate polished identities from hurried graphics.',
  },
  {
    number: '06',
    title: 'Design built around the audience',
    description:
      'Aesthetic decisions reflect the people you want to reach—building genuine resonance rather than following fleeting trends.',
  },
] as const;

export const BRANDING_AUDIENCES = [
  {
    key: 'startups' as const,
    name: 'Startups and entrepreneurs',
    note: 'Launch with a coherent visual identity instead of pieced-together graphics.',
  },
  {
    key: 'smb' as const,
    name: 'Small and medium businesses',
    note: 'Present products and services professionally across digital and print materials.',
  },
  {
    key: 'ecommerce' as const,
    name: 'E-commerce brands',
    note: 'Create cohesive packaging, labels, banners and product presentation assets.',
  },
  {
    key: 'education' as const,
    name: 'Educational institutions',
    note: 'Maintain clear, trustworthy communication across campaigns and collateral.',
  },
  {
    key: 'professional' as const,
    name: 'Professional service providers',
    note: 'Communicate credibility through refined stationery, decks and digital visuals.',
  },
  {
    key: 'refresh' as const,
    name: 'Established businesses refreshing identity',
    note: 'Modernise visual systems thoughtfully while preserving core brand recognition.',
  },
] as const;

export const BRANDING_WHY_ITEMS = [
  {
    number: '01',
    title: 'Creative and strategic thinking',
    description:
      'Every visual decision begins with what your business needs to communicate and stand for.',
  },
  {
    number: '02',
    title: 'Custom-designed visual identities',
    description:
      'Original marks, grids and systems shaped around your brief—never recycled template kits.',
  },
  {
    number: '03',
    title: 'Attention to detail',
    description:
      'Disciplined typography, balanced proportions and clean asset preparation from concept to export.',
  },
  {
    number: '04',
    title: 'Consistent brand communication',
    description:
      'Structured identity guidelines that keep digital, campaign and print touchpoints aligned.',
  },
  {
    number: '05',
    title: 'Business-focused design approach',
    description:
      'Design created to support recognition, usability and clear customer understanding.',
  },
  {
    number: '06',
    title: 'Collaborative creative process',
    description:
      'Transparent checkpoints and agreed feedback rounds so decisions remain clear and purposeful.',
  },
] as const;

export const BRANDING_FAQS: FaqEntry[] = [
  {
    id: 'included',
    question: 'What is included in your branding services?',
    answer:
      'Depending on the agreed scope, branding can include logo design, logo variations, colour palette selection, typography direction, supporting graphic elements and practical brand usage guidelines.',
  },
  {
    id: 'logo-vs-identity',
    question: 'What is the difference between logo design and brand identity?',
    answer:
      'A logo is the primary visual mark that identifies your business. A brand identity is the broader visual system around it—colours, typography, layouts, graphic patterns and guidelines—that keeps every touchpoint consistent.',
  },
  {
    id: 'redesign',
    question: 'Can you redesign my existing logo?',
    answer:
      'Yes. We can discuss refining or modernising an existing logo based on what should stay recognisable and where clarity or versatility needs improvement.',
  },
  {
    id: 'social-creatives',
    question: 'Do you design social media posts and creatives?',
    answer:
      'Yes. We design Instagram posts, stories, carousels, promotional creatives and reusable social media templates aligned with your brand direction.',
  },
  {
    id: 'print-ready',
    question: 'Do you provide print-ready design files?',
    answer:
      'Yes. For print projects such as business cards, flyers, brochures or packaging labels, final files can be prepared in suitable high-resolution print formats as agreed in the project scope.',
  },
  {
    id: 'from-scratch',
    question: 'Can you create a complete brand identity from scratch?',
    answer:
      'Yes. We can guide new businesses from initial creative direction and logo concepts through typography, colours, supporting visuals and key brand applications.',
  },
  {
    id: 'revisions',
    question: 'How many design revisions are included?',
    answer:
      'The number of revision rounds is agreed upfront in the project proposal based on scope and complexity, ensuring refinements stay focused and structured.',
  },
  {
    id: 'info-needed',
    question: 'What information do you need before starting a design project?',
    answer:
      'Helpful starting details include an overview of your business, target audience, core offerings, project goals, required deliverables, any existing brand assets and visual references you gravitate toward.',
  },
  {
    id: 'source-files',
    question: 'Do you provide editable design source files?',
    answer:
      'Editable source files can be included depending on the agreed project deliverables and package scope. Final export formats are confirmed before work begins.',
  },
  {
    id: 'start-project',
    question: 'How can I start a project with ARJUNA 00AM?',
    answer:
      'Reach out via WhatsApp or email with a brief note about what you need designed. We will review your requirements, suggest a suitable scope and outline next steps.',
  },
];
