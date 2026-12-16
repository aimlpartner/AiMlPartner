export const BUSINESS_EMAIL = 'info@aimlpartner.com';
export const FOUNDER_EMAIL = 'deepak@aimlpartner.com';

export interface BlueprintPillar {
  num: string;
  slug: string;
  url: string;
  title: string;
  headline: string;
  description: string;
  whatYouGet: string[];
  startingPrice: string;
  ctaLabel: string;
  overviewSummary: string;
  overviewServices: string[];
}

export interface PackageDetail {
  title: string;
  price: string;
  timeline: string;
  summary: string;
  deliverables: string[];
  bestFor?: string | string[];
  examples?: string[];
  examplesTitle?: string;
  note?: string;
  extraNotes?: string[];
}

export interface IndustryTrack {
  title: string;
  audience: string;
  solutions: string[];
}

export interface PricingRow {
  service: string;
  price: string;
  timeline: string;
  to: string;
}

export interface PricingCategoryTable {
  title: string;
  to: string;
  rows: PricingRow[];
}

export const PROBLEM_POINTS: string[] = [
  'Leads get missed because follow-ups are manual.',
  'Employees spend hours on repetitive tasks.',
  'Customer inquiries take too long to answer.',
  'Business information is scattered across multiple platforms.',
  'Your website doesn’t communicate your real value.',
  'Your marketing depends on finding time to create content.',
  'You know AI can help, but don’t know where to start.',
];

export const SERVICE_PILLARS: BlueprintPillar[] = [
  {
    num: '01',
    slug: 'build-modernize',
    url: '/services/build-modernize',
    title: 'Build & Modernize',
    headline: 'Better digital experiences. Smarter products. Connected technology.',
    description:
      'We design and develop business websites, modernize existing platforms, build MVPs and AI-powered applications, and connect the tools your business already uses.',
    whatYouGet: [
      'Professional business websites.',
      'AI-enabled websites.',
      'Web and mobile MVPs.',
      'AI-native applications.',
      'Third-party integrations.',
      'Model Context Protocol (MCP) implementations.',
    ],
    startingPrice: 'Starting at $300 for standard integrations.',
    ctaLabel: 'Explore Build & Modernize',
    overviewSummary: 'Develop or modernize your digital products and business technology.',
    overviewServices: [
      'Website Refresh & Update',
      'AI Business Website',
      'Third-Party Integrations',
      'MCP Implementation',
      'Web/Mobile MVP',
      'AI-Native Application',
    ],
  },
  {
    num: '02',
    slug: 'ai-automation',
    url: '/services/ai-automation',
    title: 'AI & Business Automation',
    headline: 'Give your team time back. Make everyday operations more efficient.',
    description:
      'We identify repetitive business processes and implement practical automation using AI, APIs, business applications and human approval workflows.',
    whatYouGet: [
      'Automated lead management.',
      'Customer inquiry assistants.',
      'Email and document processing.',
      'Invoice extraction and routing.',
      'Appointment automation.',
      'Internal business assistants.',
      'Reporting and operational workflows.',
    ],
    startingPrice: 'Projects from $500.',
    ctaLabel: 'Explore AI Automation',
    overviewSummary: 'Reduce manual work and improve business operations.',
    overviewServices: [
      'AI Opportunity Audit',
      'Single Workflow Automation',
      'Business Automation Pack',
      'AI Business Assistant',
    ],
  },
  {
    num: '03',
    slug: 'brand-distribution',
    url: '/services/brand-distribution',
    title: 'Brand & Distribution',
    headline: 'Turn your knowledge, expertise and business value into consistent market visibility.',
    description:
      'We help founders, consultants and businesses develop their positioning, build their digital identity and establish repeatable content and distribution systems.',
    whatYouGet: [
      'Brand strategy.',
      'Founder personal branding.',
      'Content strategy.',
      'Founder-led thought leadership.',
      'LinkedIn content.',
      'Blogs and newsletters.',
      'Multi-channel content distribution.',
    ],
    startingPrice: 'Monthly partnerships from $1,800.',
    ctaLabel: 'Explore Brand & Distribution',
    overviewSummary: 'Build your identity, communicate your expertise and reach your audience consistently.',
    overviewServices: [
      'Brand Foundation Sprint',
      'Founder Personal Brand Setup',
      'Business Brand & Digital Identity',
      'Content Engine Setup',
      'Monthly Content & Distribution',
      'Growth Content Partner',
      'Founder-to-Content System',
    ],
  },
  {
    num: '04',
    slug: 'product-media',
    url: '/services/product-media',
    title: 'Product Launch & Media',
    headline: 'Make complex products easier to understand, trust and buy.',
    description:
      'We create product videos, explainers, demo videos and launch assets that help technology companies communicate their products clearly.',
    whatYouGet: [
      'Product introduction videos.',
      'Software demo videos.',
      'Animated explainers.',
      'Product launch kits.',
      'Complete product storytelling assets.',
    ],
    startingPrice: 'Projects from $750.',
    ctaLabel: 'Explore Product & Media',
    overviewSummary: 'Communicate your product value through effective visual storytelling.',
    overviewServices: [
      'Product Intro Video',
      'Product Demo Video',
      'Animated Explainer',
      'Product Launch Video Kit',
      'Complete Product Storytelling Kit',
    ],
  },
];

export const WHO_WE_HELP = [
  {
    title: 'Small and Medium-Sized Businesses',
    description:
      'Reduce repetitive administration, improve customer response and connect business applications without building a large technology team.',
  },
  {
    title: 'Professional Service Firms',
    description:
      'Automate client intake, document handling, appointment coordination, follow-ups and internal knowledge access.',
  },
  {
    title: 'Startups and Founders',
    description:
      'Validate ideas, build MVPs, develop AI-powered products and create a practical go-to-market presence.',
  },
  {
    title: 'SaaS and Technology Companies',
    description:
      'Build product integrations, AI functionality, MCP implementations, product demos and launch communication assets.',
  },
  {
    title: 'Consultants and Independent Experts',
    description:
      'Turn professional expertise into a recognizable brand and a consistent content engine.',
  },
];

export const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Understand',
    description: 'Learn about your business, customers, systems and challenges.',
  },
  {
    step: '02',
    title: 'Identify',
    description: 'Find the opportunities where technology can create meaningful value.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Define the solution, deliverables, scope, costs and timeline.',
  },
  {
    step: '04',
    title: 'Build',
    description: 'Implement, integrate and test the solution.',
  },
  {
    step: '05',
    title: 'Launch',
    description: 'Deploy, train and hand over the working solution.',
  },
  {
    step: '06',
    title: 'Improve',
    description: 'Support, maintain and expand as your business grows.',
  },
];

export const WHY_AIML_PARTNER = [
  {
    title: 'Business-first thinking',
    description: 'We focus on your business objectives before selecting technology.',
  },
  {
    title: 'Clear deliverables',
    description: 'Know exactly what you are purchasing, what will be delivered and when.',
  },
  {
    title: 'Fixed-scope pricing',
    description: 'No unnecessary complexity or open-ended consulting engagements.',
  },
  {
    title: 'Human oversight',
    description: 'AI should support people and business decisions, not create uncontrolled processes.',
  },
  {
    title: 'One implementation partner',
    description: 'Websites, automation, applications, integrations and distribution under one roof.',
  },
  {
    title: 'Built to evolve',
    description: 'Start with one valuable solution and expand when the business is ready.',
  },
];

export const AUDIT_OFFER = {
  fixedPrice: '$500',
  timeline: '3–5 business days',
  creditNote: 'The $500 audit fee is credited toward an eligible implementation purchased within 30 days.',
  homeDeliverables: [
    'Business workflow assessment.',
    'Five prioritized AI opportunities.',
    'Recommended solutions and integrations.',
    'Implementation priorities.',
    'Estimated project costs.',
    'A practical 30–90 day roadmap.',
  ],
  whatWeReview: [
    'Your current business workflows.',
    'Repetitive administrative tasks.',
    'Customer communication.',
    'Sales and lead management.',
    'Existing business applications.',
    'Data movement between systems.',
    'Potential AI and automation opportunities.',
  ],
  whatYouReceive: [
    'Business workflow assessment.',
    'Review of up to three agreed workflows.',
    'Five prioritized AI opportunities.',
    'Recommended tools and integrations.',
    'Implementation priorities.',
    'Estimated costs.',
    '30–90 day implementation roadmap.',
    'Findings presentation.',
  ],
  whoShouldPurchase: [
    'Business owners who want to introduce AI.',
    'Companies with repetitive administrative work.',
    'Professional service firms.',
    'Businesses already using several disconnected applications.',
    'Teams unsure which AI tools to adopt.',
    'Founders planning AI-enabled products.',
  ],
  howItWorks: [
    'Book the audit.',
    'Complete the discovery questionnaire.',
    'Attend a business discovery session.',
    'Share agreed process information and examples.',
    'Receive the assessment and roadmap.',
  ],
};

export const BUILD_MODERNIZE_PACKAGES: PackageDetail[] = [
  {
    title: 'Website Refresh & Update',
    price: '$1,500',
    timeline: '5–7 business days',
    summary: 'Give your existing website a more professional, modern and effective experience.',
    deliverables: [
      'Review of the existing website.',
      'Homepage redesign and agreed key-page improvements.',
      'Mobile responsiveness.',
      'Typography, colors and visual consistency.',
      'Content and layout improvements.',
      'Contact forms and CTA improvements.',
      'Basic on-page SEO.',
      'Basic performance and accessibility checks.',
      'Testing and deployment.',
    ],
    bestFor: 'Businesses with an existing website that needs a professional refresh without rebuilding everything.',
  },
  {
    title: 'AI Business Website',
    price: '$3,500',
    timeline: '2–3 weeks',
    summary: 'A modern business website designed to communicate your value and make it easier for customers to take action.',
    deliverables: [
      'Website strategy and sitemap.',
      'Up to 8 standard pages.',
      'Custom responsive design.',
      'AI-powered FAQ or inquiry assistant.',
      'Lead capture and contact forms.',
      'CRM or email integration (one standard integration).',
      'Analytics setup.',
      'Basic technical SEO and on-page optimization.',
      'Deployment and handover.',
    ],
    bestFor: 'Small businesses, professional firms, consultants and growing companies.',
  },
  {
    title: 'Third-Party Integrations',
    price: 'From $300',
    timeline: '2–5 business days for a standard integration',
    summary: 'Make your existing business applications work together.',
    examplesTitle: 'Examples',
    examples: [
      'Website to CRM.',
      'Contact form to email or CRM.',
      'Calendly to CRM.',
      'Stripe payment notifications.',
      'Google Sheets to business applications.',
      'Email marketing platform integrations.',
      'Slack notifications.',
      'Webhook and API integrations.',
    ],
    deliverables: [
      'Integration requirements.',
      'Configuration or API connection.',
      'Field mapping.',
      'Basic error handling.',
      'Testing.',
      'Documentation.',
    ],
    extraNotes: [
      '$300 starting price for a simple, predefined integration.',
      'Complex APIs, multiple systems and custom data transformations require a separate quote.',
    ],
  },
  {
    title: 'MCP Implementation',
    price: 'From $5,000',
    timeline: '3–5 weeks',
    summary:
      'Connect AI applications and compatible tools through the Model Context Protocol. MCP can provide a standardized way for AI applications to discover and use approved tools and data sources.',
    deliverables: [
      'Technical discovery and architecture.',
      'MCP server implementation or configuration.',
      'Approved tool definitions.',
      'Authentication and permission configuration.',
      'Connection to agreed business systems.',
      'Input validation and error handling.',
      'Logging and security controls.',
      'Testing and documentation.',
      'Deployment and handover.',
    ],
    bestFor: 'SaaS companies, AI startups and businesses developing tool-connected AI applications.',
    note: 'Important: The price covers a defined implementation scope. Additional systems, enterprise security requirements and ongoing infrastructure are quoted separately.',
  },
  {
    title: 'Web/Mobile MVP',
    price: 'From $9,000',
    timeline: '6–10 weeks',
    summary: 'Turn a validated idea into a working product that real users can test.',
    deliverables: [
      'Product discovery workshop.',
      'MVP feature definition.',
      'User journeys and wireframes.',
      'Responsive product interface.',
      'Agreed core functionality.',
      'Backend and database setup.',
      'User authentication where required.',
      'One agreed external integration.',
      'Testing and deployment.',
      'Basic product documentation.',
    ],
    bestFor: 'Startup founders, domain experts and businesses validating a new digital product.',
    note: 'The MVP is intentionally focused on essential functionality rather than a full-scale enterprise platform.',
  },
  {
    title: 'AI-Native Application',
    price: 'From $10,000',
    timeline: '6–12 weeks',
    summary: 'Build an application where AI is part of the core product experience.',
    examplesTitle: 'Potential capabilities',
    examples: [
      'AI-powered search and knowledge retrieval.',
      'Conversational interfaces.',
      'Document processing.',
      'AI recommendations.',
      'Workflow orchestration.',
      'Intelligent data extraction.',
      'Human approval and review.',
      'Role-based access.',
    ],
    deliverables: [
      'Product and AI use-case discovery.',
      'Solution architecture.',
      'UX and application interface.',
      'Agreed AI functionality.',
      'Model and API integration.',
      'Prompt and response configuration.',
      'Basic evaluation and quality testing.',
      'Human oversight mechanisms.',
      'Deployment and documentation.',
    ],
    bestFor: 'SaaS companies, AI startups and businesses building differentiated AI products.',
    note: 'Model usage, cloud hosting, external APIs and advanced security requirements are additional.',
  },
];

export const AUTOMATION_CATEGORIES = [
  {
    name: 'Sales',
    items: ['Lead capture and qualification.', 'Lead routing.', 'Follow-up reminders.', 'CRM updates.'],
  },
  {
    name: 'Customer Service',
    items: [
      'Frequently asked questions.',
      'Inquiry classification.',
      'Customer support assistance.',
      'Escalation to human representatives.',
    ],
  },
  {
    name: 'Administration',
    items: ['Email classification.', 'Document organization.', 'Task creation.', 'Meeting summaries.'],
  },
  {
    name: 'Finance',
    items: ['Invoice data extraction.', 'Expense classification.', 'Approval routing.', 'Payment reminders.'],
  },
  {
    name: 'Human Resources',
    items: [
      'Candidate information organization.',
      'Recruitment coordination.',
      'Onboarding workflows.',
      'Employee document processing.',
    ],
  },
  {
    name: 'Operations',
    items: ['Job assignments.', 'Status notifications.', 'Internal task routing.', 'Operational reporting.'],
  },
  {
    name: 'Marketing',
    items: [
      'Content repurposing.',
      'Campaign coordination.',
      'Publishing workflows.',
      'Marketing performance summaries.',
    ],
  },
  {
    name: 'Management',
    items: ['Weekly KPI reports.', 'Data consolidation.', 'Management summaries.', 'Business alerts.'],
  },
  {
    name: 'Appointments',
    items: ['Booking confirmations.', 'Reminders.', 'Rescheduling requests.', 'Follow-up communication.'],
  },
  {
    name: 'Documentation',
    items: ['Meeting summaries.', 'Action-item tracking.', 'Knowledge organization.', 'Document search.'],
  },
];

export const AUTOMATION_PACKAGES: PackageDetail[] = [
  {
    title: 'AI Opportunity Audit',
    price: '$500',
    timeline: '3–5 business days',
    summary: 'Find out where AI can make a practical difference.',
    deliverables: [
      '1. Initial business discovery.',
      '2. Review of up to three agreed workflows.',
      '3. Identification of repetitive activities.',
      '4. Five prioritized automation opportunities.',
      '5. Recommended tools and integrations.',
      '6. Estimated implementation costs.',
      '7. Prioritized 30–90 day roadmap.',
      '8. Final findings presentation.',
    ],
    note: 'The audit fee is credited toward an eligible implementation purchased within 30 days.',
  },
  {
    title: 'Single Workflow Automation',
    price: '$1,500',
    timeline: '1–2 weeks',
    summary: 'Automate one clearly defined repetitive business process.',
    deliverables: [
      'Workflow discovery.',
      'Current and future process mapping.',
      'Automation design.',
      'Configuration and integration.',
      'Error handling.',
      'Human approval where needed.',
      'Testing.',
      'Deployment.',
      'Basic documentation.',
    ],
    note: 'Example: A website lead enters a form, is categorized, added to the CRM and assigned for follow-up.',
  },
  {
    title: 'Business Automation Pack',
    price: '$3,500',
    timeline: '2–3 weeks',
    summary: 'Connect up to three related business workflows.',
    deliverables: [
      'Discovery and process mapping.',
      'Up to three agreed workflows.',
      'Up to three standard application connections.',
      'Automation configuration.',
      'Notifications and task routing.',
      'Error handling.',
      'Human approval steps.',
      'End-to-end testing.',
      'Documentation and handover.',
    ],
    note: 'Example: Lead capture + customer follow-up + appointment reminders.',
  },
  {
    title: 'AI Business Assistant',
    price: '$5,500',
    timeline: '3–4 weeks',
    summary: 'Give your team an AI assistant that can help access business information and complete approved tasks.',
    examplesTitle: 'Potential capabilities',
    examples: [
      'Answer questions using approved business documents.',
      'Search internal knowledge.',
      'Assist with customer inquiries.',
      'Draft emails and responses.',
      'Create tasks.',
      'Retrieve approved information from connected applications.',
      'Escalate uncertain requests.',
      'Require approval before sensitive actions.',
    ],
    deliverables: [
      'Use-case discovery.',
      'Knowledge-source preparation.',
      'Assistant design and configuration.',
      'One agreed interface or channel.',
      'Up to two standard integrations.',
      'Guardrails and escalation rules.',
      'Testing and refinement.',
      'Deployment.',
      'User guide and handover.',
    ],
    bestFor: 'Businesses that want an internal knowledge assistant or customer-facing business assistant.',
  },
];

export const AUTOMATION_METRICS = [
  'Time spent on the existing process.',
  'Number of manual steps.',
  'Response times.',
  'Error and rework frequency.',
  'Volume of transactions handled.',
  'Adoption and usage.',
];

export const BRAND_DISTRIBUTION_PACKAGES: PackageDetail[] = [
  {
    title: 'Brand Foundation Sprint',
    price: '$1,500',
    timeline: '1 week',
    summary: 'Build the strategic foundation of your brand.',
    deliverables: [
      'Brand discovery session.',
      'Audience definition.',
      'Positioning statement.',
      'Value proposition.',
      'Brand messaging.',
      'Brand personality and voice.',
      'Key differentiators.',
      'Messaging framework.',
      'Brand direction document.',
    ],
    bestFor: 'New businesses, startups and founders establishing their market identity.',
  },
  {
    title: 'Founder Personal Brand Setup',
    price: '$2,000',
    timeline: '2 weeks',
    summary: 'Establish a credible and consistent professional identity for a founder or industry expert.',
    deliverables: [
      'Founder positioning.',
      'Target audience definition.',
      'Expertise and topic pillars.',
      'Personal brand narrative.',
      'LinkedIn headline and About section.',
      'Profile content recommendations.',
      'Founder voice and tone guide.',
      '10 starter content ideas.',
      '5 initial LinkedIn post drafts.',
    ],
    bestFor: 'Startup founders, consultants, executives and professionals building industry authority.',
  },
  {
    title: 'Business Brand & Digital Identity',
    price: '$3,500',
    timeline: '2–3 weeks',
    summary: 'Develop a consistent brand identity and digital communication foundation.',
    deliverables: [
      'Brand discovery and positioning.',
      'Audience and competitor review.',
      'Messaging framework.',
      'Brand voice guidelines.',
      'Visual direction.',
      'Logo design or refinement.',
      'Color and typography system.',
      'Basic brand guidelines.',
      'Website messaging recommendations.',
      'Social media visual templates.',
    ],
    bestFor: 'Growing businesses and startups preparing for a stronger market presence.',
  },
  {
    title: 'Content Engine Setup',
    price: '$1,500',
    timeline: '1 week',
    summary: 'Build a repeatable system for planning, creating and distributing content.',
    deliverables: [
      'Content strategy.',
      'Three to five content pillars.',
      'Audience and topic mapping.',
      'Content calendar for 30 days.',
      'Brand voice and content guidelines.',
      'Reusable content templates.',
      'AI-assisted content workflow.',
      'Approval and publishing process.',
      'Distribution channel plan.',
    ],
    bestFor: 'Businesses and founders who want consistency without starting from scratch every week.',
  },
  {
    title: 'Monthly Content & Distribution',
    price: '$1,800/month',
    timeline: 'Monthly engagement',
    summary: 'Turn your business knowledge and ideas into consistent content.',
    deliverables: [
      '8 LinkedIn posts.',
      '2 blog or newsletter articles.',
      '4 short-form content adaptations.',
      'Monthly content calendar.',
      'Brand voice consistency.',
      'Content editing and optimization.',
      'Distribution-ready assets.',
      'Monthly performance summary.',
    ],
    note: 'The client provides source material, expertise, approved messaging and required assets.',
  },
  {
    title: 'Growth Content Partner',
    price: '$3,000/month',
    timeline: 'Monthly engagement',
    summary: 'A more comprehensive content and distribution partnership for founders and businesses actively building their market presence.',
    deliverables: [
      '12 LinkedIn posts.',
      '4 blog or newsletter articles.',
      '8 short-form content adaptations.',
      'Monthly campaign planning.',
      'Content repurposing.',
      'Multi-channel publishing coordination.',
      'Founder or brand voice refinement.',
      'Monthly performance review.',
      'Next-month content recommendations.',
    ],
    note: 'Paid advertising, influencer fees, original filming and community management are not included.',
  },
];

export const FOUNDER_TO_CONTENT_OFFER = {
  title: 'Founder-to-Content System',
  subtitle: 'Your ideas. Your experience. Your voice. Consistently distributed.',
  setupPrice: '$2,500',
  monthlyPrice: '$1,800',
  intro:
    'Most founders have valuable ideas but don’t have the time to turn those ideas into consistent content. Our Founder-to-Content System captures your expertise and converts it into a structured content engine. You spend approximately 60 minutes per month in a recorded founder interview.',
  conversationOutputs: [
    'LinkedIn thought leadership.',
    'Founder opinions and perspectives.',
    'Educational posts.',
    'Industry commentary.',
    'Blog articles.',
    'Newsletter material.',
    'Short-form video scripts and adaptations.',
    'A monthly content distribution plan.',
  ],
  initialSetup: [
    'Founder discovery.',
    'Personal brand positioning.',
    'Audience definition.',
    'Voice and communication guide.',
    'Content pillars.',
    'Interview framework.',
    'Content production workflow.',
  ],
  everyMonth: [
    'One recorded interview of up to 60 minutes.',
    '8 LinkedIn posts.',
    '2 blog or newsletter articles.',
    '4 short-form video scripts or content adaptations.',
    'Content calendar.',
    'Editing and approval.',
    'Distribution-ready content assets.',
  ],
  monthlySystemSummary: [
    '8 LinkedIn posts.',
    '2 blog or newsletter articles.',
    '4 short-form video scripts or content adaptations.',
    'Monthly content calendar.',
    'Founder voice refinement.',
    'Distribution-ready assets.',
  ],
  setupPageList: [
    'Founder positioning.',
    'Audience definition.',
    'Brand narrative.',
    'Expertise pillars.',
    'Voice and tone guide.',
    'Interview framework.',
    'Content workflow.',
  ],
  howItWorks: [
    { step: 'Listen', description: 'We capture your real ideas and experiences.' },
    { step: 'Extract', description: 'We identify the strongest insights and opinions.' },
    { step: 'Create', description: 'We transform them into content for different formats.' },
    { step: 'Refine', description: 'You review and approve the content.' },
    { step: 'Distribute', description: 'We prepare the content for your selected channels.' },
    { step: 'Learn', description: 'We review performance and improve the next cycle.' },
  ],
  bestFor: [
    'Startup founders.',
    'CEOs and executives.',
    'Consultants.',
    'Industry experts.',
    'Professional service providers.',
    'B2B business owners.',
  ],
};

export const PRODUCT_MEDIA_PACKAGES: PackageDetail[] = [
  {
    title: 'Product Intro Video',
    price: '$750',
    timeline: '5–7 business days',
    summary: 'A short introduction that explains your product and its primary value.',
    deliverables: [
      'Message and storyline.',
      'Short video structure.',
      'Editing using supplied assets.',
      'Text and motion graphics.',
      'Music from approved or licensed sources.',
      'One primary video export.',
      'Two revision rounds.',
    ],
    bestFor: 'Landing pages, social media and product introductions.',
  },
  {
    title: 'Product Demo Video',
    price: '$1,500',
    timeline: '1–2 weeks',
    summary: 'Show customers how your product works.',
    deliverables: [
      'Demo storyline.',
      'Screen recording editing.',
      'Feature highlights.',
      'Motion graphics.',
      'Voiceover coordination or supplied narration.',
      'Captions.',
      'Final video export.',
      'Two revision rounds.',
    ],
    bestFor: 'SaaS products, software sales and sales enablement.',
  },
  {
    title: 'Animated Explainer',
    price: '$2,500',
    timeline: '2–3 weeks',
    summary: 'Explain a complex product, technology or process through animation.',
    deliverables: [
      'Concept and messaging.',
      'Script.',
      'Storyboard.',
      '2D motion graphics and animation.',
      'Typography and visual transitions.',
      'Voiceover coordination.',
      'Music and sound design.',
      'Final video export.',
      'Two revision rounds.',
    ],
    bestFor: 'AI startups, technology companies and B2B software providers.',
  },
  {
    title: 'Product Launch Video Kit',
    price: '$3,500',
    timeline: '2–3 weeks',
    summary: 'Prepare the video assets needed to communicate a product launch.',
    deliverables: [
      'Product launch narrative.',
      'One primary launch video.',
      'One short product teaser.',
      'Three social media cutdowns.',
      'Product feature highlights.',
      'Captions and branded graphics.',
      'Final export formats.',
    ],
    bestFor: 'Funded startups, SaaS launches and conference announcements.',
  },
  {
    title: 'Complete Product Storytelling Kit',
    price: '$5,000',
    timeline: '3–4 weeks',
    summary: 'A comprehensive product communication package.',
    deliverables: [
      'Product positioning workshop.',
      'Core product messaging.',
      'Product story and narrative.',
      'One primary product video.',
      'One product demo video.',
      'One animated explainer or agreed motion-graphics asset.',
      'Five short-form cutdowns.',
      'Product feature graphics.',
      'Website and social media video assets.',
      'Final export package.',
    ],
    bestFor: [
      'SaaS companies.',
      'AI startups.',
      'B2B technology companies.',
      'Fintech products.',
      'Funded startups.',
      'Conference exhibitors.',
      'Sales enablement teams.',
    ],
  },
];

export const INDUSTRY_TRACKS: IndustryTrack[] = [
  {
    title: 'Professional Services',
    audience: 'For consultants, accounting firms, legal support businesses, agencies and advisory companies.',
    solutions: [
      'Client inquiry assistants.',
      'Appointment coordination.',
      'Document processing.',
      'Lead qualification.',
      'Client onboarding.',
      'Internal knowledge search.',
      'Professional brand development.',
    ],
  },
  {
    title: 'Home & Field Service Businesses',
    audience: 'For contractors, maintenance providers, cleaning companies and field service operators.',
    solutions: [
      'Lead capture and qualification.',
      'Estimate request routing.',
      'Appointment reminders.',
      'Job assignment.',
      'Customer notifications.',
      'Review request workflows.',
      'Website modernization.',
    ],
  },
  {
    title: 'SaaS & Technology Companies',
    audience: 'For software companies and technology providers.',
    solutions: [
      'AI application development.',
      'MCP implementation.',
      'API integrations.',
      'Product demos.',
      'Product launch assets.',
      'Customer support assistants.',
      'Product storytelling.',
    ],
  },
  {
    title: 'Startups & Founders',
    audience: 'For early-stage companies and entrepreneurs validating ideas.',
    solutions: [
      'MVP development.',
      'AI-native applications.',
      'Product discovery.',
      'Founder branding.',
      'Content distribution.',
      'Launch communication.',
    ],
  },
  {
    title: 'Financial & Professional Operations',
    audience: 'For businesses with repetitive documentation and administrative workflows.',
    solutions: [
      'Invoice extraction.',
      'Document classification.',
      'Approval routing.',
      'Reporting assistance.',
      'Customer communication.',
    ],
  },
];

export const HOW_WE_WORK_STEPS = [
  {
    step: 'Step 1',
    title: 'Tell Us About Your Business',
    description:
      'Share your challenge, idea or requirement. We learn about your current process, customers, technology and desired outcome.',
  },
  {
    step: 'Step 2',
    title: 'Define the Solution',
    description: 'We identify the appropriate approach and agree on:',
    bullets: [
      'Scope.',
      'Deliverables.',
      'Timeline.',
      'Price.',
      'Required access and dependencies.',
      'Success criteria.',
    ],
  },
  {
    step: 'Step 3',
    title: 'Build and Implement',
    description:
      'Our team develops, configures or integrates the agreed solution. You receive progress updates at defined milestones.',
  },
  {
    step: 'Step 4',
    title: 'Test and Review',
    description:
      'We test the agreed functionality and review it with you. You can provide feedback within the agreed review and revision process.',
  },
  {
    step: 'Step 5',
    title: 'Launch and Handover',
    description: 'We deploy the approved solution and provide:',
    bullets: [
      'Access details.',
      'Basic documentation.',
      'User guidance.',
      'Agreed training.',
      'Handover information.',
    ],
  },
  {
    step: 'Step 6',
    title: 'Support and Improve',
    description: 'Choose a suitable maintenance or ongoing partnership plan.',
  },
];

export const DELIVERY_PRINCIPLES = [
  'Business objectives before technology.',
  'Fixed scope before development.',
  'Clear communication.',
  'Human review for important AI actions.',
  'Security and privacy considered from the beginning.',
  'Practical solutions over unnecessary complexity.',
];

export const PRICING_TABLES: PricingCategoryTable[] = [
  {
    title: 'Build & Modernize',
    to: '/services/build-modernize',
    rows: [
      { service: 'Website Refresh', price: '$1,500', timeline: '5–7 days', to: '/services/build-modernize' },
      { service: 'AI Business Website', price: '$3,500', timeline: '2–3 weeks', to: '/services/build-modernize' },
      { service: 'Third-Party Integration', price: 'From $300', timeline: '2–5 days', to: '/services/build-modernize' },
      { service: 'MCP Implementation', price: 'From $5,000', timeline: '3–5 weeks', to: '/services/build-modernize' },
      { service: 'Web/Mobile MVP', price: 'From $9,000', timeline: '6–10 weeks', to: '/services/build-modernize' },
      { service: 'AI-Native Application', price: 'From $10,000', timeline: '6–12 weeks', to: '/services/build-modernize' },
    ],
  },
  {
    title: 'AI & Business Automation',
    to: '/services/ai-automation',
    rows: [
      { service: 'AI Opportunity Audit', price: '$500', timeline: '3–5 days', to: '/ai-opportunity-audit' },
      { service: 'Single Workflow', price: '$1,500', timeline: '1–2 weeks', to: '/services/ai-automation' },
      { service: 'Automation Pack', price: '$3,500', timeline: '2–3 weeks', to: '/services/ai-automation' },
      { service: 'AI Business Assistant', price: '$5,500', timeline: '3–4 weeks', to: '/services/ai-automation' },
    ],
  },
  {
    title: 'Brand & Distribution',
    to: '/services/brand-distribution',
    rows: [
      { service: 'Brand Foundation Sprint', price: '$1,500', timeline: '1 week', to: '/services/brand-distribution' },
      { service: 'Founder Personal Brand', price: '$2,000', timeline: '2 weeks', to: '/services/brand-distribution' },
      { service: 'Business Brand Identity', price: '$3,500', timeline: '2–3 weeks', to: '/services/brand-distribution' },
      { service: 'Content Engine Setup', price: '$1,500', timeline: '1 week', to: '/services/brand-distribution' },
      { service: 'Monthly Content', price: '$1,800/month', timeline: 'Monthly', to: '/services/brand-distribution' },
      { service: 'Growth Content Partner', price: '$3,000/month', timeline: 'Monthly', to: '/services/brand-distribution' },
      { service: 'Founder-to-Content', price: '$2,500 setup + $1,800/month', timeline: 'Monthly', to: '/founder-to-content' },
    ],
  },
  {
    title: 'Product Launch & Media',
    to: '/services/product-media',
    rows: [
      { service: 'Product Intro Video', price: '$750', timeline: '5–7 days', to: '/services/product-media' },
      { service: 'Product Demo Video', price: '$1,500', timeline: '1–2 weeks', to: '/services/product-media' },
      { service: 'Animated Explainer', price: '$2,500', timeline: '2–3 weeks', to: '/services/product-media' },
      { service: 'Product Launch Video Kit', price: '$3,500', timeline: '2–3 weeks', to: '/services/product-media' },
      { service: 'Complete Product Storytelling Kit', price: '$5,000', timeline: '3–4 weeks', to: '/services/product-media' },
    ],
  },
];

export const MAINTENANCE_PLANS = [
  {
    title: 'Essential Care',
    price: '$250/month',
    lead: '',
    items: [
      'Website backups.',
      'Software and security updates.',
      'Uptime checks.',
      'Basic technical maintenance.',
    ],
  },
  {
    title: 'Business Care',
    price: '$500/month',
    lead: 'Everything in Essential Care, plus:',
    items: ['Up to 3 hours of minor website changes and support per month.'],
  },
  {
    title: 'Growth Care',
    price: '$900/month',
    lead: 'Everything in Business Care, plus:',
    items: [
      'Up to 8 hours of development and support per month.',
      'Priority support.',
      'Minor improvements within the existing scope.',
    ],
  },
];

export const PRICING_NOTES = [
  'All project prices are in USD.',
  'Starting prices are subject to technical discovery.',
  'Project timelines begin after approval, deposit and receipt of required materials and access.',
  'Hosting, paid plugins, model usage, API subscriptions and third-party services are separate.',
  'Major new features and scope changes require a separate estimate.',
  'Monthly support hours do not roll over.',
  'Unused hours have no cash value.',
  'Applicable taxes are additional.',
];

export const ABOUT_BELIEFS = [
  {
    title: 'Business first. Technology second.',
    description: 'We understand the business challenge before choosing the solution.',
  },
  {
    title: 'Build what is useful.',
    description: 'We prioritize practical solutions over unnecessary features and technology hype.',
  },
  {
    title: 'Keep humans in command.',
    description:
      'AI should support people, improve decisions and remove repetitive work while keeping appropriate human oversight.',
  },
  {
    title: 'Make complexity simple.',
    description: 'Our job is to make technology understandable, accessible and useful.',
  },
  {
    title: 'Grow with the customer.',
    description: 'Start with a meaningful improvement. Expand when the value is proven.',
  },
];

export const ALL_FAQS = [
  {
    question: 'What does AIML Partner do?',
    answer:
      'AIML Partner helps businesses implement AI, automate workflows, build websites and applications, integrate business software and develop brand and content distribution systems.',
  },
  {
    question: 'Do you work with small businesses?',
    answer:
      'Yes. We offer fixed-scope services designed for small businesses, professional service firms, startups and growing companies.',
  },
  {
    question: 'Do I need technical knowledge to work with you?',
    answer:
      'No. We explain the solution in business terms, manage the technical implementation and provide handover guidance.',
  },
  {
    question: 'How do you price projects?',
    answer:
      'We offer fixed-price packages for clearly defined services. More complex projects receive a custom proposal after discovery.',
  },
  {
    question: 'How long does an AI automation project take?',
    answer:
      'A single workflow generally takes 1–2 weeks. Larger automation packs take approximately 2–3 weeks, while AI business assistants take approximately 3–4 weeks.',
  },
  {
    question: 'Can you integrate with my existing software?',
    answer:
      'Yes. We can evaluate available APIs, webhooks and supported integrations. The exact scope depends on the applications, permissions and technical capabilities involved.',
  },
  {
    question: 'Do you build custom AI applications?',
    answer:
      'Yes. We develop AI-native applications with capabilities such as document processing, knowledge retrieval, conversational interfaces and approved workflow automation.',
  },
  {
    question: 'What is MCP?',
    answer:
      'Model Context Protocol is a standard that allows compatible AI applications to connect to approved tools and data sources. We implement MCP solutions based on defined use cases, security requirements and integrations.',
  },
  {
    question: 'Will AI replace my employees?',
    answer:
      'Our objective is to reduce repetitive work and support employees, not automatically replace people. We design human approval and escalation into workflows where needed.',
  },
  {
    question: 'Are hosting and software subscriptions included?',
    answer:
      'No. Hosting, cloud infrastructure, paid plugins, API subscriptions, model usage and other third-party costs are billed separately unless specifically included in a written proposal.',
  },
  {
    question: 'Do you provide ongoing support?',
    answer: 'Yes. We offer Essential Care, Business Care and Growth Care maintenance plans.',
  },
  {
    question: 'Do you work outside NYC and New Jersey?',
    answer:
      'Yes. We serve businesses across the United States, with a particular focus on NYC and New Jersey.',
  },
  {
    question: 'Can I start with a small project?',
    answer:
      'Absolutely. You can begin with a website refresh, a single integration, an AI Opportunity Audit or one workflow automation and expand from there.',
  },
  {
    question: 'Do you guarantee search rankings or AI search visibility?',
    answer:
      'No. We implement SEO best practices and create useful, structured content designed to improve discoverability. Search rankings and AI-generated citations depend on external systems and cannot be guaranteed.',
  },
];

export const CONTACT_SERVICE_OPTIONS = [
  'Website and digital modernization',
  'AI and business automation',
  'AI application development',
  'MCP and integrations',
  'Brand and content distribution',
  'Product launch and videos',
  'Not sure yet',
];

export const BUDGET_OPTIONS = [
  'Under $1,000 ($300–$750)',
  '$1,000 – $3,500',
  '$3,500 – $7,500',
  '$7,500 – $15,000',
  '$15,000+',
  'Not sure yet',
];

export const TIMELINE_OPTIONS = [
  'As soon as possible (1–2 weeks)',
  'This month (2–4 weeks)',
  'Next 1–3 months',
  'Just exploring options',
];
