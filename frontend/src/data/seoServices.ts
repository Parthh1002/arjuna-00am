import type { FaqEntry } from './webDevelopment';

export interface SeoServiceCard {
  letter: string;
  key: 'technical' | 'onpage' | 'offpage' | 'local' | 'content' | 'audit';
  title: string;
  description: string;
  items: readonly string[];
}

export const SEO_SERVICES: SeoServiceCard[] = [
  {
    letter: 'A',
    key: 'technical',
    title: 'Technical SEO',
    description:
      'Strengthen the underlying foundation so search engines can crawl, interpret and index your website reliably.',
    items: [
      'Website crawlability and indexability',
      'Website speed and performance optimisation',
      'Mobile usability',
      'XML sitemap and robots.txt optimisation',
      'Technical issue identification',
      'Structured data implementation where appropriate',
    ],
  },
  {
    letter: 'B',
    key: 'onpage',
    title: 'On-Page SEO',
    description:
      'Refine individual pages so content, hierarchy and metadata clearly match what your audience is searching for.',
    items: [
      'Title tag and meta description optimisation',
      'Heading structure optimisation',
      'Content optimisation',
      'Internal linking strategy',
      'Image optimisation',
      'URL structure improvements',
    ],
  },
  {
    letter: 'C',
    key: 'offpage',
    title: 'Off-Page SEO',
    description:
      'Build lasting credibility beyond your website through principled authority-building practices.',
    items: [
      'Ethical link-building strategies',
      'Backlink profile analysis',
      'Digital authority development',
      'Brand mention opportunities',
      'Competitor backlink research',
    ],
  },
  {
    letter: 'D',
    key: 'local',
    title: 'Local SEO',
    description:
      'Improve visibility for location-based searches so nearby customers can discover and contact your business easily.',
    items: [
      'Google Business Profile optimisation',
      'Local keyword targeting',
      'Local business visibility improvements',
      'NAP consistency',
      'Local landing page optimisation',
    ],
  },
  {
    letter: 'E',
    key: 'content',
    title: 'Keyword Research & Content SEO',
    description:
      'Connect search intent with practical content planning that answers real customer questions.',
    items: [
      'Search intent analysis',
      'Keyword research',
      'Keyword mapping',
      'Content gap analysis',
      'Existing content optimisation',
      'SEO-focused content planning',
    ],
  },
  {
    letter: 'F',
    key: 'audit',
    title: 'SEO Audit & Reporting',
    description:
      'Evaluate current search performance, surface priorities clearly and guide disciplined ongoing improvements.',
    items: [
      'Website SEO audits',
      'Technical issue reports',
      'Competitor analysis',
      'Performance monitoring',
      'Progress reports',
      'Actionable optimisation recommendations',
    ],
  },
];

export const SEO_MATTERS_ITEMS = [
  {
    number: '01',
    title: 'Search engine visibility',
    description:
      'Ensure your business shows up clearly when potential customers actively look for relevant products or services.',
  },
  {
    number: '02',
    title: 'Relevant organic traffic',
    description:
      'Attract visitors with genuine search intent instead of relying solely on short-term promotional reach.',
  },
  {
    number: '03',
    title: 'Brand credibility',
    description:
      'A well-structured, informative search presence reinforces trust before visitors ever click through.',
  },
  {
    number: '04',
    title: 'Better user experience',
    description:
      'Technical clarity, mobile usability and readable content structure benefit real people as much as search engines.',
  },
  {
    number: '05',
    title: 'Long-term digital presence',
    description:
      'Consistent search optimisation builds a durable foundation that continues supporting discoverability over time.',
  },
  {
    number: '06',
    title: 'Sustainable business growth',
    description:
      'Align organic search priorities with practical commercial goals rather than vanity metrics.',
  },
] as const;

export const SEO_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    note: 'Understand the business, target audience, website and objectives.',
  },
  {
    number: '02',
    title: 'Audit',
    note: 'Identify technical issues, content gaps and optimisation opportunities.',
  },
  {
    number: '03',
    title: 'Strategise',
    note: 'Build a keyword-focused SEO strategy based on search intent and business priorities.',
  },
  {
    number: '04',
    title: 'Optimise',
    note: 'Implement relevant technical, on-page and content improvements.',
  },
  {
    number: '05',
    title: 'Strengthen',
    note: 'Work on ethical off-page and local SEO opportunities where relevant.',
  },
  {
    number: '06',
    title: 'Monitor & Improve',
    note: 'Track performance, analyse progress and continuously improve the strategy.',
  },
] as const;

export const SEO_AUDIENCES = [
  {
    key: 'startups' as const,
    name: 'Startups',
    note: 'Build search foundations early so new products can be discovered organically.',
  },
  {
    key: 'local' as const,
    name: 'Local businesses',
    note: 'Strengthen visibility across nearby searches and local business listings.',
  },
  {
    key: 'ecommerce' as const,
    name: 'E-commerce stores',
    note: 'Improve category structure, product metadata and buyer-intent discovery.',
  },
  {
    key: 'education' as const,
    name: 'Educational institutions',
    note: 'Help students and families find courses, programmes and admissions information.',
  },
  {
    key: 'professional' as const,
    name: 'Professional service providers',
    note: 'Reach prospective clients searching for specialised expertise and services.',
  },
  {
    key: 'brands' as const,
    name: 'Growing brands',
    note: 'Organise content and technical hygiene to scale organic presence responsibly.',
  },
] as const;

export const SEO_WHY_ITEMS = [
  {
    number: '01',
    title: 'Business-focused SEO strategies',
    description:
      'Every keyword and technical priority ties back to practical business objectives, not checklist vanity.',
  },
  {
    number: '02',
    title: 'Technical and creative understanding',
    description:
      'Combining sound web architecture with clear, readable messaging that serves real visitors.',
  },
  {
    number: '03',
    title: 'Data-informed optimisation',
    description:
      'Using search behaviour, audit findings and ongoing monitoring to guide each next step.',
  },
  {
    number: '04',
    title: 'Transparent communication',
    description:
      'Clear explanations of what is being worked on, why it matters and what realistic expectations look like.',
  },
  {
    number: '05',
    title: 'Ethical SEO practices',
    description:
      'Sustainable, guideline-aligned methods without manipulative shortcuts or unrealistic promises.',
  },
  {
    number: '06',
    title: 'Continuous improvement',
    description:
      'Ongoing evaluation and refinement as websites, search engines and competition evolve.',
  },
] as const;

export const SEO_FAQS: FaqEntry[] = [
  {
    id: 'what-is-seo',
    question: 'What is SEO and why does my business need it?',
    answer:
      'Search Engine Optimisation (SEO) is the practice of improving your website’s structure, content and authority so search engines can understand it and show it for relevant queries. It helps potential customers discover your business organically.',
  },
  {
    id: 'how-long',
    question: 'How long does SEO take to show results?',
    answer:
      'SEO is a gradual process. Initial technical improvements can be implemented right away, while meaningful changes in organic visibility typically develop over several months depending on competition, website history and scope.',
  },
  {
    id: 'on-vs-off',
    question: 'What is the difference between on-page and off-page SEO?',
    answer:
      'On-page SEO covers improvements made directly on your website—such as content, headings, metadata, URLs and internal links. Off-page SEO focuses on external trust signals such as ethical link building, brand mentions and digital authority.',
  },
  {
    id: 'local-seo',
    question: 'Do you provide local SEO services?',
    answer:
      'Yes. Local SEO can include Google Business Profile optimisation, local keyword targeting, NAP consistency checks and local landing page improvements to help nearby audiences find your business.',
  },
  {
    id: 'improve-traffic',
    question: 'Can SEO improve my website traffic?',
    answer:
      'Strategic SEO is designed to improve visibility for relevant searches, which can support steady growth in qualified organic traffic over time. Exact traffic volumes depend on search demand, content quality and competition.',
  },
  {
    id: 'technical-audits',
    question: 'Do you perform technical SEO audits?',
    answer:
      'Yes. Technical audits inspect crawlability, indexability, site structure, mobile usability, sitemaps, robots.txt configuration, performance bottlenecks and structured data opportunities.',
  },
  {
    id: 'one-time',
    question: 'Is SEO a one-time process?',
    answer:
      'Foundational fixes can be completed as a one-time project, though long-term SEO works best as an ongoing process because search engine algorithms, competitors and user search behaviour continue to change.',
  },
  {
    id: 'reports',
    question: 'Do you provide SEO reports?',
    answer:
      'Yes. Agreed reporting covers completed optimisations, observed search performance indicators, identified technical issues and recommended next actions.',
  },
  {
    id: 'existing-website',
    question: 'Can you optimise an existing website?',
    answer:
      'Yes. We can audit your existing website and implement technical, on-page and content improvements suited to its platform and structure.',
  },
  {
    id: 'guarantee-rankings',
    question: 'Do you guarantee first-page Google rankings?',
    answer:
      'No. No ethical SEO provider can guarantee a specific ranking or first-page position because search engine algorithms, personalised search behaviour and competition continuously change. We focus on sound, transparent optimisation practices instead.',
  },
];
