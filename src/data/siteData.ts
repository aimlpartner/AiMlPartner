export type ServiceIconKey = 'Stethoscope' | 'Workflow' | 'Globe' | 'Film' | 'Share2';

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceExample {
  label: string;
  before: string;
  after: string;
}

export interface CoreService {
  slug: string;
  shortTitle: string;
  title: string;
  tagline: string;
  summary: string;
  whoItsFor: string;
  timeline: string;
  icon: ServiceIconKey;
  bullets: string[];
  deliverables: ServiceDeliverable[];
  examples: ServiceExample[];
}

export interface Venture {
  id: string;
  name: string;
  category: string;
  logo: string;
  pillLogo?: string;
  logoAlt: string;
  logoClass: string;
  image?: string;
  secondaryImage?: string;
  oneLiner: string;
  summary: string;
  outcomes: string[];
  challenge: string;
  whatWeBuilt: string[];
  tags: string[];
}

export interface PartnerLogo {
  name: string;
  src: string;
  imgClass: string;
  showLabel?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ValueProp {
  title: string;
  description: string;
}

export interface TeamMember {
  initials: string;
  name: string;
  role: string;
  bio: string;
  focus: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const CORE_SERVICES: CoreService[] = [
  {
    slug: 'dental-healthcare',
    shortTitle: 'Dental & Healthcare',
    title: 'Dental & Healthcare',
    tagline: 'Answer every patient call, fill more chairs, and cut front-desk paperwork.',
    summary:
      'Dental practices and medical clinics lose patients when phones go unanswered or reminders are sent by hand. We set up calm, reliable systems that answer patient questions, confirm appointments, follow up on hygiene recalls, and give your clinic a clean, trustworthy website.',
    whoItsFor: 'Dental practices, orthodontists, physical therapy clinics, and specialty medical offices.',
    timeline: '2–3 weeks',
    icon: 'Stethoscope',
    bullets: [
      '24/7 phone & text booking for new and returning patients',
      'Automated appointment reminders and hygiene recall follow-ups',
      'Clean clinic websites where patients can book in two clicks',
    ],
    deliverables: [
      {
        title: 'Missed-call & after-hours booking',
        description:
          'When your front desk is busy with a patient in front of them, incoming calls and texts still get answered politely and booked straight onto your schedule.',
      },
      {
        title: 'Recall & no-show follow-ups',
        description:
          'Friendly, automatic SMS and email reminders 48 hours and 2 hours before visits, plus gentle check-ins for patients overdue for a cleaning.',
      },
      {
        title: 'Faster patient intake & forms',
        description:
          'Patients fill out forms cleanly on their phone before they arrive so your staff stops re-typing insurance details and clipboard paperwork.',
      },
      {
        title: 'Clear, modern clinic websites',
        description:
          'We design and build fast websites that clearly show your treatments, doctors, location, and insurance info—making it effortless to book.',
      },
    ],
    examples: [
      {
        label: 'Morning phone rush',
        before: 'Three patients call while the receptionist is checking someone out, and two hang up.',
        after: 'Every caller gets a warm reply or instant text link to pick an open slot on the spot.',
      },
      {
        label: 'Empty hygiene chairs',
        before: 'Staff spend Friday afternoons manually calling patients who have not visited in 6 months.',
        after: 'Automatic text reminders bring overdue patients back on the calendar without manual calls.',
      },
      {
        label: 'Outdated clinic website',
        before: 'New patients struggle to find parking, hours, or a working booking button on mobile.',
        after: 'A clean, fast mobile-first clinic site that turns local searches into booked appointments.',
      },
    ],
  },
  {
    slug: 'ai-automations',
    shortTitle: 'AI Automations',
    title: 'AI Automations',
    tagline: 'Stop copying and pasting between your inbox, spreadsheets, and tools.',
    summary:
      'If someone on your team spends hours every week moving numbers between emails, PDFs, spreadsheets, CRMs, and billing apps, we automate it. Everything runs quietly in the background using the software you already pay for.',
    whoItsFor: 'Founders, operations managers, service teams, and growing companies tired of manual busywork.',
    timeline: '2–4 weeks',
    icon: 'Workflow',
    bullets: [
      'Connects email, calendars, CRMs, spreadsheets, and invoicing',
      'Reads PDFs, invoices, and forms automatically with zero typing',
      'Alerts your team only when a human decision is actually needed',
    ],
    deliverables: [
      {
        title: 'Workflow mapping in plain English',
        description:
          'We sit down with your team, watch how the repetitive work actually gets done today, and write out a clear map of what to automate first.',
      },
      {
        title: 'Custom tool connections',
        description:
          'We connect your existing apps—Gmail, Outlook, HubSpot, QuickBooks, Slack, Google Sheets, or custom databases—so updates happen once and sync everywhere.',
      },
      {
        title: 'Document & inbox sorting',
        description:
          'Incoming invoices, lead forms, and support emails are read, organized, and drafted automatically so nothing sits buried in an inbox.',
      },
      {
        title: 'Safe checks & full ownership',
        description:
          'If something looks unusual, the system flags a human instead of guessing. When we finish, every workflow and account belongs 100% to you.',
      },
    ],
    examples: [
      {
        label: 'Invoices & receipts',
        before: 'Someone opens every emailed PDF invoice and types line items into accounting software.',
        after: 'Invoices are read automatically, matched to orders, and queued for one-click approval.',
      },
      {
        label: 'New lead follow-up',
        before: 'Web leads wait hours for a manual reply while sales reps copy details into the CRM.',
        after: 'Leads get a helpful reply in under a minute and appear neatly organized in your CRM.',
      },
      {
        label: 'Client onboarding',
        before: 'After a deal closes, someone spends an hour making folders, welcome emails, and checklists.',
        after: 'Signing an agreement automatically creates folders, tasks, and the welcome note.',
      },
    ],
  },
  {
    slug: 'web-design',
    shortTitle: 'Web Design & Development',
    title: 'Web Design & Development',
    tagline: 'Websites and web apps anyone can understand in five seconds.',
    summary:
      'A confusing website costs you customers before you ever speak to them. We design and build fast, clear websites, landing pages, and custom web applications that explain exactly what you do and make it easy to book or buy.',
    whoItsFor: 'Businesses whose current site feels outdated, cluttered, slow, or hard to understand.',
    timeline: '2–4 weeks',
    icon: 'Globe',
    bullets: [
      'Clear messaging written so any visitor gets it immediately',
      'Custom, fast React & modern web builds—not bloated templates',
      'Built-in booking calendars, lead capture, and mobile polish',
    ],
    deliverables: [
      {
        title: 'Clear structure & plain-English copy',
        description:
          'We rewrite confusing jargon into simple, honest language so a visitor knows what you do, who it helps, and what to click next.',
      },
      {
        title: 'Custom design & responsive build',
        description:
          'Clean layouts built from scratch for desktop, tablet, and phone—fast loading, accessible, and free of visual clutter.',
      },
      {
        title: 'Booking, forms & real integrations',
        description:
          'Direct call scheduling, email notifications, CRM syncing, and analytics wired cleanly so every inquiry lands where your team works.',
      },
      {
        title: 'Web apps & internal portals',
        description:
          'Beyond marketing sites, we build customer dashboards, booking platforms, and internal tools tailored to how your business runs.',
      },
    ],
    examples: [
      {
        label: 'Confusing homepage',
        before: 'Visitors scroll three screens and still cannot tell what your company actually sells.',
        after: 'Within five seconds, anyone knows what you offer, sees proof, and knows how to book.',
      },
      {
        label: 'Slow template site',
        before: 'Heavy plugins make mobile pages stutter and break when you try to update text.',
        after: 'A clean, modern codebase that loads instantly and stays simple to maintain.',
      },
      {
        label: 'Disconnected booking',
        before: 'Contact forms send generic emails that sit unanswered for two days.',
        after: 'Visitors pick a time slot right on the page and get an instant calendar invite.',
      },
    ],
  },
  {
    slug: 'product-launch-videos',
    shortTitle: 'Product Launch Videos',
    title: 'Product Launch Videos',
    tagline: 'Launch films and demos that make people get your product in 60 seconds.',
    summary:
      'When you launch a new product, feature, or brand, walls of text rarely convince people. We script, design, animate, and cut crisp product launch videos and demos you can put at the top of your website, send to investors, and share across social media.',
    whoItsFor: 'Founders launching a product, SaaS teams announcing features, and brands refreshing their story.',
    timeline: '1–2 weeks',
    icon: 'Film',
    bullets: [
      'Story & script written in plain, compelling English',
      'Crisp UI animations, motion graphics, and sound design',
      'Delivered in widescreen for your site plus vertical clips for social',
    ],
    deliverables: [
      {
        title: 'Concept & 60-second script',
        description:
          'We distill your product down to the problem it solves, how it looks in action, and why it matters—without buzzword filler.',
      },
      {
        title: 'Clean UI & motion production',
        description:
          'Sharp screen choreography, product callouts, smooth pacing, and typography designed to feel crafted and modern.',
      },
      {
        title: 'Voiceover, music & sound design',
        description:
          'Balanced audio, subtle sound effects, and clean captions so the video works equally well with sound on or muted in a feed.',
      },
      {
        title: 'Multi-format launch pack',
        description:
          'You get the main 16:9 launch video for your website and Product Hunt, plus 9:16 vertical cuts ready for Instagram Reels, LinkedIn, and X.',
      },
    ],
    examples: [
      {
        label: 'Launching a new product',
        before: 'You share a link to a landing page and hope people read four paragraphs to understand it.',
        after: 'A 60-second launch film shows the product working cleanly from the very first frame.',
      },
      {
        label: 'Pitching partners or clinics',
        before: 'Every sales call starts with 10 minutes of explaining basic screens over Zoom.',
        after: 'Prospects watch your 60-second walkthrough beforehand and arrive ready to talk specifics.',
      },
      {
        label: 'Social announcement week',
        before: 'One static screenshot gets scrolled past in half a second.',
        after: 'A launch video plus three short vertical cutdowns fuel an entire week of posts.',
      },
    ],
  },
  {
    slug: 'social-media',
    shortTitle: 'Social Media Handling',
    title: 'Social Media Handling',
    tagline: 'Founder posts, Instagram graphics, and consistent weekly publishing—handled.',
    summary:
      'Founders and business owners know they should post consistently, but client work always comes first. We handle your weekly social presence—writing thoughtful founder posts for LinkedIn and X, designing Instagram posts and carousels, and keeping your calendar active every week.',
    whoItsFor: 'Founders, clinics, gyms, and B2B brands that want consistent visibility without writing all day.',
    timeline: 'Ongoing weekly cadence',
    icon: 'Share2',
    bullets: [
      'Weekly founder posts written in your real voice (LinkedIn & X)',
      'Custom Instagram posts, carousels, and short visual updates',
      'Simple review workflow—approve a week of posts in five minutes',
    ],
    deliverables: [
      {
        title: 'Founder voice & content calendar',
        description:
          'A quick 20-minute chat or your existing notes gives us real stories, client wins, and lessons to turn into authentic posts that actually sound like you.',
      },
      {
        title: 'Instagram posts & carousels',
        description:
          'Clean, on-brand visual posts and multi-slide carousels designed for clarity—no loud spammy templates or robotic stock clichés.',
      },
      {
        title: 'LinkedIn & X writing',
        description:
          'Short, readable posts sharing what you are building, how you help customers, and lessons from real projects.',
      },
      {
        title: 'Scheduling & consistency',
        description:
          'We prep, format, and schedule your queue every week using systems like BrandToPost so your channels never go quiet during busy months.',
      },
    ],
    examples: [
      {
        label: 'Empty founder profile',
        before: 'You mean to post twice a week, get busy with clients, and go silent for three months.',
        after: 'Every week goes out on schedule after one quick 5-minute approval check.',
      },
      {
        label: 'Off-brand Instagram grid',
        before: 'Random last-minute graphics that do not match your website or look trustworthy.',
        after: 'A cohesive, clean feed of carousels, product clips, and real customer stories.',
      },
      {
        label: 'Reusing launch work',
        before: 'A great product update or customer win gets shared once and forgotten.',
        after: 'Every project becomes a founder story, an Instagram carousel, and a short demo clip.',
      },
    ],
  },
];

export const LEGACY_SERVICE_SLUG_MAP: Record<string, string> = {
  'operations-automation': 'ai-automations',
  'sales-ai': 'ai-automations',
  'customer-agents': 'ai-automations',
  'custom-engineering': 'ai-automations',
};

export const VENTURES: Venture[] = [
  {
    id: 'brandtopost',
    name: 'BrandToPost',
    category: 'AI Social & Content Platform',
    logo: '/b2p_logo.png',
    logoAlt: 'BrandToPost Logo',
    logoClass: 'h-9 w-9 rounded-xl object-contain border border-white/10',
    oneLiner: 'Turns your website and brand voice into weekly social posts automatically.',
    summary:
      'We built BrandToPost because founders and small teams were tired of spending thousands on slow agencies just to get a few social posts a month. BrandToPost learns your business from your site and docs, then writes, formats, and schedules posts across LinkedIn, Instagram, and X.',
    outcomes: [
      'Learns your real brand voice from your website and product notes',
      'Drafts LinkedIn posts, Instagram carousels, and X threads in minutes',
      'Built-in review step so nothing publishes without your approval',
      'Powers our own social media handling workflows in production',
    ],
    challenge:
      'Consistent social media takes hours of writing and formatting every week. Generic AI tools spit out robotic posts that sound identical to everyone else.',
    whatWeBuilt: [
      'Brand context reader that studies your actual pages and tone',
      'Channel-specific post & carousel generator for LinkedIn, Instagram, and X',
      'Simple review and weekly scheduling calendar',
    ],
    tags: ['Social Automation', 'Brand Voice', 'In-House Product'],
  },
  {
    id: 'knwn',
    name: 'KNWN',
    category: 'Film & Commercial Crew Network',
    logo: '/knwn_logo.svg',
    pillLogo: '/knwn_icon.svg',
    logoAlt: 'KNWN Logo',
    logoClass: 'h-6 sm:h-7 w-auto object-contain',
    image: '/knwn_bts.jpg',
    oneLiner: 'Lets directors book vetted cinema crews and verified camera gear directly.',
    summary:
      'Hiring camera crews for commercial shoots used to mean paying 30% agency markups and waiting days for callbacks. We built KNWN so directors and brands can find vetted Directors of Photography, camera operators, and gaffers—complete with verified gear kits—and book them directly.',
    outcomes: [
      'Zero agency markups between directors and camera crews',
      'Verified camera and lens packages listed up front',
      'Active commercial crews across New York, Los Angeles, and London',
      'Fast crew assembly with direct scheduling and messaging',
    ],
    challenge:
      'Commercial productions wasted days emailing middlemen just to check crew availability and confirm which camera packages each operator owned.',
    whatWeBuilt: [
      'Direct crew directory with verified camera, lens, and lighting kits',
      'Fast project-based crew search and direct booking workflow',
      'Clean web experience built for busy producers on set',
    ],
    tags: ['Marketplace', 'Web Platform', 'Film & Production'],
  },
  {
    id: 'superhero-gym',
    name: 'Superhero Gym',
    category: 'Gym Operations & AI Coaching',
    logo: '/superherologo.png',
    logoAlt: 'Superhero Gym Logo',
    logoClass: 'h-9 w-auto object-contain',
    image: '/gymimg.jpeg',
    secondaryImage: '/gymimg2.png',
    oneLiner: 'All-in-one QR gym check-in, shake bar POS, and AI workout coaching.',
    summary:
      'Most gyms juggle four disconnected systems for door access, front-desk sales, memberships, and workout tracking. For Superhero Gym, we brought everything into one smooth system: fast QR turnstile entry, shake bar & supplement checkout, and an AI workout coach for members.',
    outcomes: [
      'Instant QR phone check-in synced with turnstile hardware',
      'Front-desk POS for shakes and supplements tied to member accounts',
      'Built-in workout coach tracking lifts and progressive overload',
      'Running live in active gym facilities every day',
    ],
    challenge:
      'Front-desk staff spent too much time fixing membership sync errors across separate door-lock, billing, and retail tools while members lacked workout guidance.',
    whatWeBuilt: [
      'Hardware turnstile integration with rotating mobile QR passes',
      'Unified front-desk & shake bar point-of-sale',
      'Member workout tracking and coaching assistant',
    ],
    tags: ['Operations Software', 'Hardware Sync', 'Fitness'],
  },
];

export const PARTNER_LOGOS: PartnerLogo[] = [
  {
    name: 'BrandToPost',
    src: '/b2p_logo.png',
    imgClass: 'h-7 w-7 rounded-lg object-contain border border-white/10',
    showLabel: true,
  },
  {
    name: 'KNWN',
    src: '/knwn_logo.svg',
    imgClass: 'h-5 sm:h-6 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity',
  },
  {
    name: 'Superhero Gym',
    src: '/superherologo.png',
    imgClass: 'h-8 sm:h-9 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity',
  },
  {
    name: 'MINIM',
    src: '/MINIM-logo-primary.png',
    imgClass: 'h-4 sm:h-5 w-auto object-contain mix-blend-screen opacity-80 hover:opacity-100 transition-opacity',
  },
  {
    name: 'Avenoir',
    src: '/avenoirlogo.png',
    imgClass: 'h-5 sm:h-6 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity',
  },
  {
    name: 'GVRG Industries',
    src: '/gvrgindustrieslogo.png',
    imgClass: 'h-4 sm:h-5 w-auto object-contain opacity-85 hover:opacity-100 transition-opacity',
  },
  {
    name: 'Equestria',
    src: '/equestrianlogo.png',
    imgClass: 'h-7 sm:h-8 w-auto object-contain brightness-0 invert opacity-75 hover:opacity-100 transition-opacity',
  },
  {
    name: 'Lohia Traders',
    src: '/lohiatraderslogo.png',
    imgClass: 'h-6 sm:h-7 w-auto object-contain brightness-0 invert opacity-75 hover:opacity-100 transition-opacity',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'STEP 01',
    title: 'Free 30-minute call',
    description:
      'Tell us what takes too much time or what you want to launch. No sales pitch—we just listen and map out what makes sense.',
  },
  {
    step: 'STEP 02',
    title: 'Clear plan & fixed price',
    description:
      'Within a day or two, you get a plain-English plan showing exactly what we will build, when it launches, and the exact flat price.',
  },
  {
    step: 'STEP 03',
    title: 'Build & weekly previews',
    description:
      'We build your website, automation, video, or social calendar and show you real working progress—not slide decks.',
  },
  {
    step: 'STEP 04',
    title: 'Launch & support',
    description:
      'Everything goes live in your own accounts. You own 100% of what we built, with optional ongoing support or monthly content.',
  },
];

export const WHY_AIML: ValueProp[] = [
  {
    title: 'Plain English, always.',
    description:
      'Anyone from a 10-year-old to a 70-year-old business owner should understand what we do and how it helps. We never hide behind technical buzzwords.',
  },
  {
    title: 'One team for systems & creative.',
    description:
      'You do not need one agency for your website, another for automations, another for launch videos, and another for social posts. We connect all of it.',
  },
  {
    title: 'Fixed prices, no surprises.',
    description:
      'We agree on the scope, timeline, and price before we start. No surprise hourly bills and no long consulting retainers that produce nothing.',
  },
  {
    title: 'We build our own products.',
    description:
      'BrandToPost, KNWN, and Superhero Gym are real platforms we built and run ourselves. We bring that same builder standard to every client.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    initials: 'RM',
    name: 'Robert Molnar',
    role: 'Business Operations & Revenue',
    bio: 'Makes sure every website, automation, or campaign we build ties directly to real business growth and clear numbers.',
    focus: ['Business Strategy', 'Operations', 'Client Growth'],
  },
  {
    initials: 'RI',
    name: 'Rich Miró',
    role: 'Brand, Video & Creative',
    bio: 'Turns complex products into crisp launch videos, visual stories, and brand messaging anyone understands right away.',
    focus: ['Launch Videos', 'Brand Story', 'Social Creative'],
  },
  {
    initials: 'DP',
    name: 'Deepak Porwal',
    role: 'Product & Go-to-Market',
    bio: 'Works closely with founders and clinics to turn everyday bottlenecks into simple, practical plans that launch fast.',
    focus: ['Discovery', 'Offer Clarity', 'Launch Planning'],
  },
  {
    initials: 'AM',
    name: 'Anand M',
    role: 'CRM & Clinic Systems',
    bio: 'Connects booking tools, CRMs, and patient or customer databases cleanly without breaking how your staff already works.',
    focus: ['CRM Sync', 'Healthcare Flows', 'Data Setup'],
  },
  {
    initials: 'MS',
    name: 'Manu Singh',
    role: 'AI & Backend Engineering',
    bio: 'Builds the behind-the-scenes automations and AI tools that keep your business running smoothly and privately.',
    focus: ['AI Automations', 'Private Systems', 'Reliability'],
  },
  {
    initials: 'GB',
    name: 'Garvit Bansal',
    role: 'Web & Product Engineering',
    bio: 'Designs and builds fast websites, web apps, and dashboards that feel effortless for both your team and your customers.',
    focus: ['Web Development', 'Dashboards', 'Product Builds'],
  },
];

export const COMMON_FAQS: FAQItem[] = [
  {
    question: 'What does AIML Partner actually do?',
    answer:
      'We do five practical things: dental & healthcare systems, AI automations, web design & development, product launch videos, and weekly social media handling.',
  },
  {
    question: 'Do I own the website and tools you build?',
    answer:
      'Yes, 100%. Once we finish, all websites, code, video files, and automation workflows live in your accounts and belong completely to you.',
  },
  {
    question: 'Do I need a technical team on my side?',
    answer:
      'Not at all. We handle setup, design, connections, and testing from start to finish, and walk your team through everything in simple terms.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Most websites, launch videos, and focused automations go live in 2 to 4 weeks. Social media handling runs on a steady weekly rhythm.',
  },
  {
    question: 'Can you help with both tech and marketing?',
    answer:
      'Yes. That is why clients like working with us—we can build your website and automations, then shoot your launch video and run your weekly posts.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Pick a 30-minute time slot in the calendar below. We will talk through what you need, answer your questions, and send you a clear fixed-price plan.',
  },
];
