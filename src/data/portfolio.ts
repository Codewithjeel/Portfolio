/**
 * ============================================================================
 * JINAL JINGER — CENTRAL PORTFOLIO & HR RESUME DATA
 * Real profile, education, work experience, owned Instagram ventures,
 * Canva posters & vectors, client service packages, and shipped builds.
 * ============================================================================
 */

export type ProjectCategory = 'All' | 'Full-Stack & ERP' | 'Web & Commerce' | 'UI & Creative';

export type DeliveryType = 'Live Client' | 'Owned Venture' | 'Engineering Build' | 'Motion / 3D Demo';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  deliveryType: DeliveryType;
  year: string;
  role: string;
  duration: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  metrics: ProjectMetric[];
  accentColor: string;
  images: ProjectScreenshot[];
  videoUrl?: string;
  externalUrl?: string;
  externalLabel?: string;
  featured?: boolean;
}

export interface ExpertisePillar {
  id: string;
  index: string;
  title: string;
  tagline: string;
  proficiency: number;
  description: string;
  capabilities: string[];
  tools: { name: string; level: string }[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  type: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  status: string;
}

export interface OwnedBrandItem {
  id: string;
  handle: string;
  name: string;
  niche: string;
  url: string;
  ownership: string;
  summary: string;
  responsibilities: string[];
  previewImage?: string;
  accentColor: string;
}

export interface ClientServicePackage {
  id: string;
  code: string;
  title: string;
  idealFor: string;
  timeline: string;
  summary: string;
  deliverables: string[];
  referenceWork: string;
}

export interface PosterWorkItem {
  id: string;
  title: string;
  client: string;
  category: 'Client Posters' | 'Logos & Vectors';
  tool: string;
  src: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    firstName: 'Jinal',
    monogram: 'J.',
    fullName: 'Jinal Jinger',
    legalName: 'Jinal Jinger Sachinbhai',
    headlineRole: 'Full-Stack Developer · Brand & UI Designer · Social Media Strategist',
    rotatingTitles: [
      'Full-Stack Web Developer',
      'ERP, AI & SaaS Builder',
      'Graphic & Canva Designer',
      'Reels & Social Strategist',
    ],
    heroManifesto:
      'I bridge Full-Stack Software Engineering (React.js, TypeScript, TanStack, PHP, Python/Django, MySQL) with Graphic Design, Canva Posters, Reels Video Editing, and hands-on Instagram Brand Growth — shipping production software and campaigns from concept to conversion.',
    location: 'Vadodara, Gujarat — 390006 · Remote & On-Site',
    timezone: 'Asia/Kolkata',
    resumePdfUrl: '/Jinal_Jinger_Resume.pdf',
    availability: {
      badge: 'OPEN FOR FULL-TIME ROLES & FREELANCE',
      status: 'Available Immediately',
      targetRoles: [
        'Full-Stack Web Developer (React / PHP / Python)',
        'Frontend & UI/UX Developer',
        'Creative Technologist & Digital Brand Specialist',
      ],
      workStyle: 'Vadodara / Gujarat · Hybrid · Remote',
      responseSla: 'Replies within 12h',
    },
    contact: {
      email: 'jeeljinger1711@gmail.com',
      phone: '+91 7779012100',
      whatsappUrl:
        'https://wa.me/917779012100?text=Hi%20Jinal%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20role%20or%20project.',
      githubUrl: 'https://github.com/Codewithjeel',
      githubHandle: 'Codewithjeel',
      linkedinUrl: 'https://www.linkedin.com/in/jinaljinger1711',
      linkedinHandle: 'in/jinaljinger1711',
      socials: [
        {
          label: 'GitHub',
          handle: '@Codewithjeel',
          url: 'https://github.com/Codewithjeel',
        },
        {
          label: 'LinkedIn',
          handle: 'in/jinaljinger1711',
          url: 'https://www.linkedin.com/in/jinaljinger1711',
        },
        {
          label: 'Minimal Kicks',
          handle: '@minimal_kicks',
          url: 'https://www.instagram.com/minimal_kicks/',
        },
        {
          label: 'Aastha Lining',
          handle: '@aastha_lining_works',
          url: 'https://www.instagram.com/aastha_lining_works/',
        },
        {
          label: 'Direct Email',
          handle: 'jeeljinger1711@gmail.com',
          url: 'mailto:jeeljinger1711@gmail.com',
        },
        {
          label: 'Resume PDF',
          handle: 'Jinal_Jinger_Resume.pdf',
          url: '/Jinal_Jinger_Resume.pdf',
        },
      ],
    },
  },

  /** Instant evaluation strip for HR, recruiters & hiring managers */
  hirerSnapshot: [
    { label: 'SHIPPED APPS', value: '13+', detail: 'Live Client, AI, ERP & 3D' },
    { label: 'CREATIVES', value: '9+', detail: 'Canva Posters & Vectors' },
    { label: 'ACADEMICS', value: '7.87', detail: 'MSU BCA · Pursuing MCA' },
    { label: 'SKILL SCOPE', value: '360°', detail: 'Code · Design · Reels · SEO' },
  ],

  /** Marquee kinetic typography strips */
  marqueeStrips: {
    primary: [
      'FULL-STACK DEVELOPMENT',
      'LIVE CLIENT STOREFRONTS',
      'ERP, AI & CRM SYSTEMS',
      'CANVA POSTERS & LOGOS',
      'REELS & VIDEO EDITING',
      'SOCIAL MEDIA GROWTH',
    ],
    secondary: [
      'REACT.JS',
      'TYPESCRIPT',
      'TANSTACK START',
      'PHP / MYSQL',
      'PYTHON / DJANGO',
      'THREE.JS / GSAP',
      'CANVA PRO',
      'VECTOR LOGOS',
      'REELS EDITING',
      'TECHNICAL SEO',
    ],
  },

  about: {
    eyebrow: '04 / Background & Education',
    titleLine1: 'Code that scales,',
    titleItalic: 'visuals',
    titleLine2: 'that convert.',
    bioLead:
      'I am Jinal Jinger — a Full-Stack Developer and Creative Brand Operator pursuing my MCA at CHARUSAT after graduating in BCA (7.87 CGPA) from The Maharaja Sayajirao University of Baroda.',
    bioBody:
      'Unlike single-track specialists, I own the entire digital pipeline: building responsive React/TanStack/PHP/Django web apps, live client e-commerce stores, AI placement platforms, and GST-ready ERP dashboards, while crafting Canva promotional posters, custom logos, vector mascots, short-form Reels, and Instagram brand growth.',
    principles: [
      {
        code: 'P—01',
        title: 'Full-Stack Ownership',
        body: 'From database design (MySQL) and REST APIs to interactive 3D frontends and automated Excel reporting.',
      },
      {
        code: 'P—02',
        title: 'Business-First Engineering',
        body: 'Every ERP, CRM, and e-commerce storefront is built around real workflows: GST invoices, due follow-ups, and WhatsApp conversion.',
      },
      {
        code: 'P—03',
        title: 'Canva, Vectors & Reels',
        body: 'Hands-on visual designer producing restaurant menu posters (UK client), signage billboards, custom mascots, and Reels edits.',
      },
      {
        code: 'P—04',
        title: 'Founder Accountability',
        body: 'Running @minimal_kicks and @aastha_lining_works solo instilled deadline discipline, customer focus, and ROI thinking.',
      },
    ],
    educationList: [
      {
        degree: 'Master of Computer Applications (MCA)',
        institution: 'Charotar University of Science and Technology (CHARUSAT)',
        period: '2025 — 2027',
        score: 'Pursuing',
        status: 'Postgraduate',
      },
      {
        degree: 'Bachelor of Computer Applications (BCA)',
        institution: 'The Maharaja Sayajirao University of Baroda (MSU)',
        period: '2022 — 2025',
        score: '7.87 CGPA',
        status: 'Graduated',
      },
      {
        degree: 'HSC — Commerce Stream',
        institution: 'Netaji Model School, Vadodara',
        period: 'May 2022',
        score: '85.45%',
        status: 'Completed',
      },
    ] as EducationItem[],
  },

  expertise: [
    {
      id: 'fullstack-web',
      index: '01',
      title: 'Full-Stack Web Development',
      tagline: 'Frontend interfaces, backend APIs & database-driven web applications',
      proficiency: 95,
      description:
        'Designing and shipping complete web applications from pixel-clean UI components to server-side logic, authentication, REST API integrations, and relational MySQL/SQLite schemas.',
      capabilities: [
        'Dynamic React.js, TanStack Router/Start, TypeScript & Tailwind CSS',
        'Backend logic & routing in PHP, Python/Django & Node REST APIs',
        'Authenticated onboarding, role-based access & form validation',
        'MySQL database architecture, CRUD pipelines & technical SEO',
      ],
      tools: [
        { name: 'React.js / TypeScript', level: 'Core' },
        { name: 'TanStack / Vite / Tailwind', level: 'Core' },
        { name: 'PHP & MySQL', level: 'Core' },
        { name: 'Python / Django', level: 'Proficient' },
        { name: 'REST APIs', level: 'Core' },
      ],
    },
    {
      id: 'erp-crm-systems',
      index: '02',
      title: 'Business ERP, AI & Analytics Platforms',
      tagline: 'GST billing, AI placement tools, CEO queues & Excel reports',
      proficiency: 93,
      description:
        'Translating business workflows and student placement pipelines into structured platforms covering GST tax invoices, lead pipelines, AI resume intelligence, and live financial KPIs.',
      capabilities: [
        'GST tax invoicing, quotation tracking & payment follow-up ledgers',
        'AI resume intelligence, skill-gap tracking & budget analytics',
        'Auto-synced Excel (.xlsx) report exports & 6-month profit charts',
        'Executive CRM dashboards, recruitment ATS & OKR tracking',
      ],
      tools: [
        { name: 'ERP & Billing Flows', level: 'Core' },
        { name: 'CRM Lead Pipelines', level: 'Core' },
        { name: 'AI Placement / Insights', level: 'Proficient' },
        { name: 'Excel (.xlsx) Export', level: 'Core' },
      ],
    },
    {
      id: 'graphic-video-design',
      index: '03',
      title: 'Graphic Design, Canva & Video Editing',
      tagline: 'Client promotional posters, custom logos, vector mascots & Reels',
      proficiency: 92,
      description:
        'Crafting scroll-stopping Canva campaigns and vector brand assets for Indian and international clients — spanning restaurant lunch-deal promos (UK), signage billboards, custom mascots, and Reels edits.',
      capabilities: [
        'Client Canva posters (Indian House Coulsdon UK, Dolphin Enterprise)',
        'Short-form Instagram Reels editing, pacing, captions & hooks',
        'Custom vector mascots, logos (MECA, Grizzly) & illustration art',
        'Mobile-first UI/UX wireframing & Three.js/GSAP interactive showcases',
      ],
      tools: [
        { name: 'Canva Pro Posters', level: 'Core' },
        { name: 'Video & Reels Editing', level: 'Core' },
        { name: 'Logos & Vector Art', level: 'Core' },
        { name: 'Three.js / GSAP Motion', level: 'Proficient' },
      ],
    },
    {
      id: 'social-growth-seo',
      index: '04',
      title: 'Social Media Management & Digital Growth',
      tagline: 'End-to-end Instagram page ownership, posting calendars & SEO funnels',
      proficiency: 90,
      description:
        'Proven hands-on ownership running active Instagram businesses from scratch — managing content calendars, daily posting, audience engagement, WhatsApp conversion funnels, and website SEO.',
      capabilities: [
        'Complete solo management of @minimal_kicks & @aastha_lining_works',
        'Content strategy, consistent posting workflows & hashtag/SEO optimization',
        'Instagram-to-WhatsApp direct sales & custom order inquiry pipelines',
        'Marketing analytics tracking & organic traffic optimization',
      ],
      tools: [
        { name: 'Instagram Business Ops', level: 'Core' },
        { name: 'Content Creation', level: 'Core' },
        { name: 'SEO Optimization', level: 'Proficient' },
        { name: 'WhatsApp Sales Funnels', level: 'Core' },
      ],
    },
  ] as ExpertisePillar[],

  /** Client Service Packages & Delivery Workflow */
  clientServices: {
    packages: [
      {
        id: 'svc-web',
        code: 'Service 01',
        title: 'Business Websites & D2C Storefronts',
        idealFor: 'Retail Brands, Agencies & Local Businesses',
        timeline: '1–2 Weeks',
        summary:
          'Fast, mobile-first websites and product catalogs engineered for high inquiry and WhatsApp conversion — built like FixMyKicks Delhi, Dolphin 3D Studio, and MinimalKicks.',
        deliverables: [
          'Responsive custom UI & animated hero sections',
          'Multi-filter catalog, search & Quick-View modals',
          'Direct WhatsApp Order Bag & inquiry forms',
          'Technical SEO setup & Netlify / Vercel live launch',
        ],
        referenceWork: 'FixMyKicks Delhi · Dolphin 3D · Disha & Badal',
      },
      {
        id: 'svc-erp',
        code: 'Service 02',
        title: 'Custom ERP, AI & CRM Dashboards',
        idealFor: 'SMBs, Colleges, Agencies & SaaS Teams',
        timeline: '2–4 Weeks',
        summary:
          'Replace scattered spreadsheets with tailored platforms for GST invoicing, lead pipelines, AI resume/budget analysis, employee attendance, and Excel reporting.',
        deliverables: [
          'Role-based login & secure MySQL / Django / REST APIs',
          'GST invoices, quotations & due payment reminders',
          'Live revenue charts & one-click .xlsx Excel export',
          'AI skill-gap, ATS, or expense analytics workflows',
        ],
        referenceWork: 'Dolphin ERP · CareerBridge AI · CORE System CRM',
      },
      {
        id: 'svc-brand',
        code: 'Service 03',
        title: 'Canva Posters, Branding & Reels Growth',
        idealFor: 'Restaurants, Retail Stores & Instagram Brands',
        timeline: 'Project or Monthly',
        summary:
          'Complete creative production under one roof — Canva promotional posters, menu boards, custom vector logos, short-form Reels editing, and daily social management.',
        deliverables: [
          'Custom geometric logos & vector mascot graphics',
          'Canva lunch-deal posters, billboards & story banners',
          'Beat-synced Instagram Reels & promo video edits',
          'Posting schedule, captions & DM funnel setup',
        ],
        referenceWork: 'Indian House UK · Dolphin Posters · @minimal_kicks',
      },
    ] as ClientServicePackage[],
    workflowSteps: [
      {
        step: '01',
        title: 'Scope & Brand Audit',
        detail: '15-min call or WhatsApp brief to align on goals, target customers, and timeline.',
      },
      {
        step: '02',
        title: 'Visual Prototype',
        detail: 'Clean layout direction, typography, and key screens approved before heavy coding.',
      },
      {
        step: '03',
        title: 'Full-Stack Build',
        detail: 'Responsive frontend, backend/database logic, WhatsApp/SEO hooks, and testing.',
      },
      {
        step: '04',
        title: 'Launch & Support',
        detail: 'Live domain deployment, speed check, handover walkthrough, and post-launch tweaks.',
      },
    ],
  },

  /** Real Canva Posters, Client Campaigns & Vector Artwork */
  posterGallery: [
    {
      id: 'ih-launch',
      title: 'Grand Launch Social Poster',
      client: 'Indian House Coulsdon (UK)',
      category: 'Client Posters',
      tool: 'Canva Pro',
      src: '/showcase/posters/indian-house-launch.jpg',
    },
    {
      id: 'ih-lunch-7',
      title: 'Lunch Deals £7 Menu Creative',
      client: 'Indian House Coulsdon (UK)',
      category: 'Client Posters',
      tool: 'Canva Pro',
      src: '/showcase/posters/indian-house-lunch-7.jpg',
    },
    {
      id: 'ih-lunch-6',
      title: 'Lunch Deals £6 Platter Banner',
      client: 'Indian House Coulsdon (UK)',
      category: 'Client Posters',
      tool: 'Canva Pro',
      src: '/showcase/posters/indian-house-lunch-6.jpg',
    },
    {
      id: 'dolphin-led-board',
      title: 'LED Signage Showcase Poster',
      client: 'Dolphin Enterprise',
      category: 'Client Posters',
      tool: 'Canva Pro',
      src: '/showcase/posters/dolphin-led-board-poster.jpg',
    },
    {
      id: 'dolphin-brand-collage',
      title: 'Brand Identity & Signage Flyer',
      client: 'Dolphin Enterprise',
      category: 'Client Posters',
      tool: 'Canva Pro',
      src: '/showcase/posters/dolphin-brand-identity-poster.jpg',
    },
    {
      id: 'dolphin-billboard',
      title: 'Outdoor Billboard Promo + QR',
      client: 'Dolphin Enterprise',
      category: 'Client Posters',
      tool: 'Canva Pro',
      src: '/showcase/posters/dolphin-billboard-poster.jpg',
    },
    {
      id: 'grizzly-mascot',
      title: 'Grizzly Esports / Team Mascot',
      client: 'Vector Brand Identity',
      category: 'Logos & Vectors',
      tool: 'Vector Illustration',
      src: '/showcase/posters/grizzly-mascot-vector.png',
    },
    {
      id: 'meca-logo',
      title: 'MECA Circuit & Gear Logotype',
      client: 'Engineering Brand Mark',
      category: 'Logos & Vectors',
      tool: 'Brand Identity',
      src: '/showcase/meca-logo.png',
    },
    {
      id: 'sugar-skull-vector',
      title: 'Line Art & Color Fill Study',
      client: 'Vector Artwork Study',
      category: 'Logos & Vectors',
      tool: 'Vector Illustration',
      src: '/showcase/vector-skull-study.jpg',
    },
  ] as PosterWorkItem[],

  /** Solo-owned Instagram ventures */
  ownedBrands: [
    {
      id: 'minimal-kicks-ig',
      handle: '@minimal_kicks',
      name: 'Minimal Kicks',
      niche: 'D2C Sneaker Brand · Storefront + Instagram Commerce',
      url: 'https://www.instagram.com/minimal_kicks/',
      ownership: 'Founder & 100% Solo Operator',
      summary:
        'Built and operate the complete Minimal Kicks sneaker brand — combining custom web storefronts (141+ sneaker catalog + 3D Grail Vault) with daily Instagram posts, product posters, sneaker showcase Reels, and direct WhatsApp fulfillment.',
      responsibilities: [
        'Custom Web Storefront (V1 + 3D V2)',
        'Product Posters & Carousel Creatives',
        'Sneaker Showcase Reels Editing',
        'DM & WhatsApp Order Conversion',
      ],
      previewImage: '/showcase/minimalkicks-vault.jpg',
      accentColor: '#c8a97e',
    },
    {
      id: 'aastha-lining-ig',
      handle: '@aastha_lining_works',
      name: 'Aastha Lining Works',
      niche: 'Business Brand Page · Visuals, Reels & Social Growth',
      url: 'https://www.instagram.com/aastha_lining_works/',
      ownership: 'Owner & End-to-End Digital Manager',
      summary:
        'Own and manage the digital presence of Aastha Lining Works end-to-end — designing promotional posters, editing short-form Reels showcasing craftsmanship/work, writing captions, scheduling consistent posts, and handling client inquiries.',
      responsibilities: [
        'Brand Positioning & Page Management',
        'Promotional Posters & Canva Design',
        'Work Showcase Reels & Video Editing',
        'Posting Schedule & Client Inquiries',
      ],
      accentColor: '#c8a97e',
    },
  ] as OwnedBrandItem[],

  /**
   * Projects ordered intentionally:
   * 01: Apple iPhone 15 Pro (Video Row 1)
   * 02: Zentry (Video Row 2)
   * 03: MinimalKicks (Video Row 3)
   * 04..13: Standard project cards (NO video on FixMyKicks Delhi)
   */
  projects: [
    {
      id: 'iphone15-titanium',
      index: '01',
      title: 'Apple iPhone 15 Pro — 3D WebGL Showcase',
      subtitle: 'Interactive Three.js Titanium 3D Model, Video Carousel & GSAP Motion',
      category: 'UI & Creative',
      deliveryType: 'Motion / 3D Demo',
      year: '2026',
      role: 'Frontend & 3D WebGL Developer',
      duration: 'React · Vite · Tailwind',
      summary:
        'Built an Apple iPhone 15 Pro product experience using React, Vite, Tailwind CSS, Three.js, and GSAP — featuring a 4-slide Highlights video carousel, a live rotatable 3D Titanium iPhone with color/size switches, and A17 Pro gaming showcase.',
      problem:
        'Recreating hardware-grade product storytelling on the web requires synchronizing video timelines with real-time WebGL 3D inspection.',
      architecture:
        'Integrated @react-three/fiber / Three.js 3D iPhone geometry with smooth OrbitControls rotation, 4 Titanium finish shaders, 6.1"/6.7" size transitions, and a GSAP progress-tracked video carousel.',
      highlights: [
        'Rendered a live rotatable Three.js 3D iPhone 15 Pro with 4 Titanium finishes and 6.1"/6.7" size switching',
        'Built a 4-video Highlights carousel featuring animated progress indicators and replay/pause controls',
        'Choreographed GSAP scroll timelines across Titanium storytelling and A17 Pro gaming frame sections',
      ],
      stack: ['React', 'Vite', 'Tailwind CSS', 'Three.js / WebGL', 'GSAP', 'Interactive 3D'],
      metrics: [
        { label: '3D ENGINE', value: 'Three.js' },
        { label: 'FINISHES', value: '4 Titanium' },
        { label: 'MODELS', value: '6.1" / 6.7"' },
      ],
      accentColor: '#c8a97e',
      videoUrl: '/showcase/videos/iphone15-demo.mp4',
      images: [
        {
          src: '/showcase/iphone15-hero.jpg',
          caption: 'Apple iPhone 15 Pro — Titanium Hero, Highlights Reel & Live 3D WebGL Model',
        },
      ],
      featured: true,
    },
    {
      id: 'zentry-metagame',
      index: '02',
      title: 'Zentry — Metagame Interactive Showcase',
      subtitle: 'GSAP Scroll-Choreographed Gaming World with Video Bento Cards',
      category: 'UI & Creative',
      deliveryType: 'Motion / 3D Demo',
      year: '2026',
      role: 'Frontend Motion Developer',
      duration: 'React · Vite · Tailwind',
      summary:
        'High-craft animated gaming landing experience built with React, Vite, Tailwind CSS, and GSAP ScrollTrigger — featuring video hero transitions, expanding clip-path scroll portals, interactive 3D-tilted Bento video cards, and audio controls.',
      problem:
        'Modern gaming and digital IP sites demand fluid full-viewport video choreography and scroll-driven transitions without dropping frames.',
      architecture:
        'Engineered modular React components powered by GSAP ScrollTrigger clip-path animations, custom perspective tilt handlers across 5 Bento feature videos, and pre-buffered video hero loops.',
      highlights: [
        'Built full-viewport video hero with instant trailer switch transitions and kinetic typography',
        'Choreographed GSAP ScrollTrigger clip-path expansion into the "Welcome to Zentry" world banner',
        'Implemented interactive perspective-tilt Bento cards (Radint, Zigma, Nexus, Azul) with live looping videos',
      ],
      stack: ['React', 'Vite', 'Tailwind CSS', 'GSAP ScrollTrigger', 'Video Choreography', '3D Tilt UI'],
      metrics: [
        { label: 'VIDEO CARDS', value: '8 Live' },
        { label: 'MOTION ENGINE', value: 'GSAP 3' },
        { label: 'STACK', value: 'React+Vite' },
      ],
      accentColor: '#c8a97e',
      videoUrl: '/showcase/videos/zentry-demo.mp4',
      images: [
        {
          src: '/showcase/zentry-hero.jpg',
          caption: 'Zentry Metagame — Live Video Hero, Kinetic Display Type & Bento World',
        },
      ],
      featured: true,
    },
    {
      id: 'minimalkicks-platform',
      index: '03',
      title: 'MinimalKicks — Live D2C Store & 3D Vault',
      subtitle: 'Sneaker E-Commerce Catalog, Quick-View & WhatsApp Order Bag',
      category: 'Web & Commerce',
      deliveryType: 'Owned Venture',
      year: '2025 — 2026',
      role: 'Founder, Full-Stack Developer & Brand Designer',
      duration: 'Live Storefront + Venture',
      summary:
        'Founded and built an active D2C sneaker brand and storefront featuring 141+ live pairs across 9 brands, real-time Brand/Gender/Price/Sort filtering, Quick-View modal, UK Size Chart, slide-out WhatsApp Order Bag, and the V2 3D Grail Vault.',
      problem:
        'Streetwear buyers browsing via Instagram DMs needed instant size/price filtering, fast mobile browsing, and frictionless WhatsApp checkout without heavy e-commerce overhead.',
      architecture:
        'Built a dark obsidian & lavender D2C storefront (Clash Display + Satoshi) with dynamic catalog filtering, WhatsApp Bag drawer, FAQ accordion, Reviews marquee, and the V2 3D Studio Grail Vault edition.',
      highlights: [
        'Engineered multi-criteria catalog filtering across 141+ sneakers, 9 brands, price tiers, gender, UK sizes & search',
        'Built slide-out WhatsApp Order Bag drawer, UK Size Chart modal, Product Quick-View & custom sneaker request form',
        'Connected Instagram Reels/posters (@minimal_kicks) directly to WhatsApp checkout achieving 4.8★ across 200+ orders',
      ],
      stack: ['HTML5 / CSS3', 'JavaScript', 'React', 'WhatsApp Bag', 'Quick-View UI', 'Canva & Reels'],
      metrics: [
        { label: 'CATALOG', value: '141+ Pairs' },
        { label: 'DELIVERED', value: '200+ Orders' },
        { label: 'RATING', value: '4.8 / 5 ★' },
      ],
      accentColor: '#c8a97e',
      videoUrl: '/showcase/videos/minimalkicks-demo.mp4',
      images: [
        {
          src: '/showcase/minimalkicks-hero-live.jpg',
          caption: 'Live Storefront — MinimalKicks D2C Hero, Filters & WhatsApp Bag',
        },
        {
          src: '/showcase/minimalkicks-vault.jpg',
          caption: 'V2 Editorial Grail Vault ("UNREAL SILHOUETTES." — 12 Curated Grails)',
        },
        {
          src: '/showcase/minimalkicks-catalog.jpg',
          caption: 'Multi-Filter Sneaker Grid (Brand, Gender, Price Tier & UK Size)',
        },
      ],
      externalUrl: 'https://www.instagram.com/minimal_kicks/',
      externalLabel: 'Visit @minimal_kicks',
      featured: true,
    },
    {
      id: 'fixmykicks-delhi',
      index: '04',
      title: 'FixMyKicks Delhi — Client Footwear Store',
      subtitle: 'Live Commercial Sneaker Storefront for Karol Bagh, New Delhi',
      category: 'Web & Commerce',
      deliveryType: 'Live Client',
      year: '2026',
      role: 'Lead Web Developer & UI Designer',
      duration: 'Live Client Launch',
      summary:
        'Designed, engineered, and deployed a high-converting live e-commerce catalog for FixMyKicks Delhi (Karol Bagh) — featuring 141+ pairs across 9 brands, live search, multi-filter sorting, UK size guide, and zero-friction WhatsApp ordering.',
      problem:
        'The Delhi footwear store needed to showcase 140+ pairs and 10,000+ sourcing network inventory online without forcing customers through complex checkout forms.',
      architecture:
        'Built an Oswald + Inter retail storefront with real-time Brand/Gender/Category/EU-Size/Price filtering, multi-angle product modal, WhatsApp Order Bag, and a dedicated custom pair sourcing form.',
      highlights: [
        'Delivered live production client store deployed at fixmykicks.netlify.app for Karol Bagh, New Delhi',
        'Engineered instant filtering across 141+ footwear pairs, 9 brands, EU 36–45 sizes & INR price brackets',
        'Integrated multi-angle Product Detail Modal, UK Size Guide, and 1-click WhatsApp Bag + Request Pair desk',
      ],
      stack: ['HTML5 / CSS3', 'JavaScript', 'Oswald + Inter UI', 'WhatsApp Bag', 'Netlify Deploy', 'Filter Engine'],
      metrics: [
        { label: 'LIVE CLIENT', value: 'New Delhi' },
        { label: 'CATALOG', value: '141 Pairs' },
        { label: 'NETWORK', value: '10k+ Pairs' },
      ],
      accentColor: '#c8a97e',
      images: [
        {
          src: '/showcase/fixmykicks-hero.png',
          caption: 'FixMyKicks Delhi — Live Hero, Brand Strip & 3-Step WhatsApp Process',
        },
        {
          src: '/showcase/fixmykicks-catalog.png',
          caption: 'Filterable Footwear Grid (UK Size Chips, Instant Bag & WhatsApp Order)',
        },
        {
          src: '/showcase/fixmykicks-request.png',
          caption: 'Delhi Network Custom Shoe Sourcing Form & Availability Check',
        },
      ],
      externalUrl: 'https://fixmykicks.netlify.app/',
      externalLabel: 'Visit Live Client Site',
    },
    {
      id: 'careerbridge-ai',
      index: '05',
      title: 'CareerBridge AI — Placement & Resume Platform',
      subtitle: 'AI Resume Intelligence, Skill-Gap Analysis & Job Matching App',
      category: 'Full-Stack & ERP',
      deliveryType: 'Engineering Build',
      year: '2026',
      role: 'Full-Stack React & TypeScript Developer',
      duration: 'MCA Campus Platform',
      summary:
        'Full-stack AI career readiness and campus placement platform engineered with TanStack Start/Router, React, TypeScript, and Tailwind CSS — enabling CHARUSAT students to analyze resumes, identify skill gaps, match jobs, and track placement progress.',
      problem:
        'University students lacked a unified portal combining structured college email onboarding, automated resume analysis, skill-gap diagnostics, and placement job matching.',
      architecture:
        'Built typed client routes (/login, /register, /resume-analysis, /skill-gap, /jobs, /verify-email) with TanStack Start, shadcn/ui + Sora typography, Sonner notifications, and authenticated REST API integration.',
      highlights: [
        'Implemented multi-step college email registration (@charusat.edu.in), verification & protected dashboard auth',
        'Architected modular TanStack Router pages for AI Resume Analysis, Skill-Gap tracking & dynamic Job Details',
        'Built clean Sora + Plus Jakarta Sans UI with accessible form states, progress steppers & toast alerts',
      ],
      stack: ['React', 'TypeScript', 'TanStack Start', 'Tailwind CSS', 'shadcn/ui', 'REST API'],
      metrics: [
        { label: 'FRAMEWORK', value: 'TanStack' },
        { label: 'AI MODULES', value: 'Resume+Gap' },
        { label: 'WORKFLOW', value: 'Auth + Jobs' },
      ],
      accentColor: '#2563eb',
      images: [
        {
          src: '/showcase/careerbridge-login.png',
          caption: 'CareerBridge AI — Authenticated Sign-In Gate (TanStack Router + Sora UI)',
        },
        {
          src: '/showcase/careerbridge-register.png',
          caption: '3-Step College Email Onboarding Flow (CHARUSAT Verification)',
        },
      ],
    },
    {
      id: 'dolphin-enterprise',
      index: '06',
      title: 'Dolphin Enterprise — 3D Studio & GST ERP',
      subtitle: 'Live 3D Signage Configurator + Full-Stack Business & Billing Suite',
      category: 'Full-Stack & ERP',
      deliveryType: 'Live Client',
      year: '2026',
      role: 'Full-Stack Web & ERP Developer',
      duration: 'End-to-End Build',
      summary:
        'Delivered both a customer-facing LED signage website (featuring an interactive Daylight/Night Glow 3D Sign Studio preview for 23+ major brands like GAIL, IFFCO & JCB) and an internal GST Billing, Quotation, Order & Excel-synced Profit ERP.',
      problem:
        'Signage fabrication clients struggled to visualize LED illumination styles online, while internal staff tracked GST invoices, pending dues, and job stages across disconnected Excel sheets.',
      architecture:
        'Paired an interactive web studio (switching fabrication materials, 5 LED glow colors & 4 mounting surfaces in real time) with a full-stack ERP dashboard tracking 44+ orders, tax invoices, payment modes, and auto-synced Dolphin_Business_Report.xlsx exports.',
      highlights: [
        'Built Live 3D Sign Studio Preview with Daylight / Night Glow toggles, 5 LED colors, and custom brand text simulation',
        'Engineered ERP KPI engine tracking Orders, Money Received, Pending Collections, Profit Margins & 6-month charts',
        'Added one-click Download Excel Report (.xlsx) & pending-customer Collect triggers for rapid billing follow-up',
      ],
      stack: ['React', 'TypeScript', 'Backend API', 'Excel (.xlsx) Sync', 'GST Billing Logic', 'Interactive UI'],
      metrics: [
        { label: 'BRANDS SERVED', value: '23+ Logos' },
        { label: 'ORDERS TRACKED', value: '44 Live' },
        { label: 'REPORTING', value: 'Auto .xlsx' },
      ],
      accentColor: '#0ea5e9',
      images: [
        {
          src: '/showcase/dolphin-website.jpg',
          caption: 'Client Website — Live 3D Sign Studio Preview (Daylight / Night Glow)',
        },
        {
          src: '/showcase/dolphin-erp.jpg',
          caption: 'Business Management ERP — GSTIN Billing, Profit KPIs & Excel Sync',
        },
      ],
    },
    {
      id: 'sankalp-ops',
      index: '07',
      title: 'SankalpOps — CEO Command & HR Suite',
      subtitle: 'Enterprise Firm CRM, Payroll Sign-Off, Recruitment ATS & OKR Cockpit',
      category: 'Full-Stack & ERP',
      deliveryType: 'Engineering Build',
      year: '2026',
      role: 'Full-Stack Systems Developer',
      duration: 'Platform Build',
      summary:
        'Executive operating suite unifying ARR sales pipeline visibility, a 12-item CEO Approval & Decision Queue, employee attendance, monthly payroll sign-off, recruitment ATS, quarterly OKRs, and Revenue-vs-OpEx analytics.',
      problem:
        'Leadership lacked a single command interface to review pending deal discounts, candidate offers, leave requests, and payroll disbursements simultaneously.',
      architecture:
        'Designed a role-centric multi-module web workspace with Ctrl+K quick search, actionable one-click Approve/Decline queues, department compensation breakdowns, and real-time pipeline funnel visualizations.',
      highlights: [
        'Consolidated 10+ enterprise modules (Executive Briefing, CRM Pipeline, Org/HR, ATS, Payroll, Leave & OKRs)',
        'Built interactive CEO Approval & Decision Queue for instant sign-off on payroll, enterprise discounts & offers',
        'Added multi-series Revenue vs. Payroll & OpEx charting and departmental headcount footprint tables',
      ],
      stack: ['React', 'TypeScript', 'Dashboard UI', 'Ctrl+K Search', 'HR/Payroll Logic', 'Data Charts'],
      metrics: [
        { label: 'WORKFLOW SUITES', value: '10+ Views' },
        { label: 'APPROVAL QUEUE', value: '1-Click' },
        { label: 'KPI COVERAGE', value: 'ARR + HR' },
      ],
      accentColor: '#10b981',
      images: [
        {
          src: '/showcase/sankalp-ceo.jpg',
          caption: 'CEO Command Center — Active ARR, Workforce, Payroll & Approval Queue',
        },
      ],
    },
    {
      id: 'system-solution',
      index: '08',
      title: 'CORE System Solution — ERP/CRM & Web',
      subtitle: 'IT Security Partner Portal + Lead, Deal, Ticket & Invoice Workspace',
      category: 'Full-Stack & ERP',
      deliveryType: 'Live Client',
      year: '2026',
      role: 'Full-Stack Developer',
      duration: 'Dual System',
      summary:
        'Built both the corporate web portal for System Solution (Vadodara HQ & Bharuch GIDC, showcasing 27+ authorized security & enterprise software brands) and the CORE CRM/ERP admin dashboard for pipeline, task timers, tickets, and invoices.',
      problem:
        'IT & cybersecurity integrators needed a credible public catalog of authorized partners alongside an internal workspace linking leads, deals, support tickets, and GST invoices.',
      architecture:
        'Paired a responsive partner showcase with a clean light-mode SaaS admin panel featuring Ctrl+K global search, built-in task timer, stage funnels, overdue invoice alerts, and credit-note accounting.',
      highlights: [
        'Showcased 27+ authorized enterprise security & software partners with quote-request workflows',
        'Engineered CRM pipeline widgets tracking deals closing soon, upcoming urgent tasks & open support tickets',
        'Implemented clean financial modules covering Invoices, Payments, Expenses, Credit Notes & Revenue analytics',
      ],
      stack: ['React', 'TypeScript', 'REST APIs', 'CRM Architecture', 'Tailwind CSS', 'Analytics'],
      metrics: [
        { label: 'IT PARTNERS', value: '27+ Brands' },
        { label: 'ADMIN VIEWS', value: '14 Modules' },
        { label: 'COMMAND UX', value: 'Ctrl+K' },
      ],
      accentColor: '#3b82f6',
      images: [
        {
          src: '/showcase/system-solution-crm.png',
          caption: 'CORE ERP & CRM Dashboard — Pipeline, Open Leads, Tasks & Invoices',
        },
        {
          src: '/showcase/system-solution-web.jpg',
          caption: 'Corporate Portal — 27+ Authorized Security & Software Brands Showcase',
        },
      ],
    },
    {
      id: 'expense-pro',
      index: '09',
      title: 'ExpensePro — AI Finance & Budget App',
      subtitle: 'Full-Stack Django Analytics, Budget Planner & Recurring Tracker',
      category: 'Full-Stack & ERP',
      deliveryType: 'Engineering Build',
      year: '2026',
      role: 'Python / Django Full-Stack Developer',
      duration: 'Full-Stack App',
      summary:
        'Full-stack personal finance web application built with Django, featuring authenticated user accounts, transaction tracking, visual Income vs. Expense distribution analytics, budget planning, recurring entries, and AI Insights.',
      problem:
        'Everyday users needed a fast, distraction-free web app to log income/expenses, monitor category budgets, and surface actionable AI insights without spreadsheet friction.',
      architecture:
        'Structured Django MVT architecture with user auth (/login, /register), protected analytics views (/dashboard, /analytics), interactive distribution charts, and modular reporting.',
      highlights: [
        'Implemented full user authentication flow with split-card UI and password visibility controls',
        'Built multi-view workspace: Dashboard, Add Transaction, Analytics, Budget Planner, Reports, AI Insights & Recurring',
        'Designed interactive Income vs. Expense charting and real-time balance calculation cards',
      ],
      stack: ['Python', 'Django', 'HTML5 / CSS3', 'SQLite / SQL', 'Charting JS', 'Auth System'],
      metrics: [
        { label: 'FRAMEWORK', value: 'Django 5' },
        { label: 'APP MODULES', value: '7 Views' },
        { label: 'ANALYTICS', value: 'AI + Charts' },
      ],
      accentColor: '#6366f1',
      images: [
        {
          src: '/showcase/expensepro-dashboard.jpg',
          caption: 'Analytics Dashboard — Income vs Expense & Category Distribution',
        },
        {
          src: '/showcase/expensepro-login.jpg',
          caption: 'Split-Card Authentication Portal (Django Auth)',
        },
      ],
    },
    {
      id: 'aura-mobile-ui',
      index: '10',
      title: 'AURA — Social Discovery Mobile UI',
      subtitle: 'Mobile-First Editorial Interface with Live Drops & Voice Prompts',
      category: 'UI & Creative',
      deliveryType: 'Engineering Build',
      year: '2026',
      role: 'Frontend & UI/UX Designer',
      duration: 'UI Architecture',
      summary:
        'Tactile mobile-first social discovery interface centered inside a realistic iPhone Dynamic Island frame, complete with Voice Note Vibe playback, 9 PM Live Drops, Spotify anthem embeds, interactive polls, and light/dark obsidian toggle.',
      problem:
        'Standard dating/social feeds feel sterile and repetitive without rich audio personality and micro-interactive polish.',
      architecture:
        'Built a responsive mobile viewport shell with keyboard-mapped swipe actions (Rewind Z, Pass ←, Superlike ↑, Like →), 5-tab navigation, and instant theme switching.',
      highlights: [
        'Crafted high-contrast editorial typography mixed with interactive voice-note waveform cards',
        'Implemented keyboard shortcuts and 5-tab bottom app navigation (Discover, Curated, 9PM Live, Matches, Profile)',
        'Supported one-click Luxury Obsidian dark theme and light editorial modes',
      ],
      stack: ['React', 'Tailwind CSS', 'UI/UX Design', 'Audio Player UI', 'Responsive Mobile Shell'],
      metrics: [
        { label: 'SHORTCUTS', value: '4 Keys' },
        { label: 'NAV TABS', value: '5 Screens' },
        { label: 'MODES', value: 'Light/Dark' },
      ],
      accentColor: '#ec4899',
      images: [
        {
          src: '/showcase/aura-mobile.jpg',
          caption: 'AURA Mobile Frame — 9 PM Live Drop, Voice Note Vibe & Discovery Cards',
        },
      ],
    },
    {
      id: 'creative-brand-agency',
      index: '11',
      title: 'NikTech, MECA & Canva Brand Studio',
      subtitle: 'Agency Full-Stack Delivery, UK/India Posters, Logos & Reels Editing',
      category: 'UI & Creative',
      deliveryType: 'Live Client',
      year: '2024 — 2026',
      role: 'Full-Stack Developer, Graphic Designer & Video Editor',
      duration: 'Agency + Freelance',
      summary:
        'Showcases agency web & SEO solutions delivered at NikTech Solution alongside Canva promotional posters (Indian House Coulsdon UK, Dolphin Enterprise), custom vector logos (MECA, Grizzly Mascot), and Reels video editing.',
      problem:
        'Small and mid-sized businesses often struggle to coordinate separate web developers, poster designers, video editors, and social media managers.',
      architecture:
        'Provided unified execution across responsive websites, account/reminder backends, SEO improvements, vector/graphic logo marks, Canva campaigns, and scroll-stopping Reels.',
      highlights: [
        'Developed responsive client websites, automated reminder modules & SEO tools at NikTech Solution',
        'Designed Canva menu & promo posters for UK client Indian House Coulsdon and Dolphin Enterprise billboards',
        'Created custom vector mascots & brand marks (MECA, Grizzly) plus edited Reels for @aastha_lining_works',
      ],
      stack: ['HTML/CSS/JS', 'PHP / MySQL', 'Canva Pro', 'Vector Logos', 'Reels Editing', 'SEO'],
      metrics: [
        { label: 'CANVA WORK', value: '9+ Creatives' },
        { label: 'CLIENTS', value: 'UK + India' },
        { label: 'AGENCY', value: 'NikTech' },
      ],
      accentColor: '#f59e0b',
      images: [
        {
          src: '/showcase/niktech-web.jpg',
          caption: 'NikTech Solution — Digital Marketing, Web, Mobile App & Video Agency Platform',
        },
        {
          src: '/showcase/posters/indian-house-launch.jpg',
          caption: 'Indian House Coulsdon (UK) — Canva Launch Campaign Poster',
        },
        {
          src: '/showcase/posters/dolphin-led-board-poster.jpg',
          caption: 'Dolphin Enterprise — LED Signage Promotional Poster',
        },
      ],
      externalUrl: 'https://www.instagram.com/aastha_lining_works/',
      externalLabel: 'Visit @aastha_lining_works',
    },
    {
      id: 'disha-weds-badal',
      index: '12',
      title: 'Disha & Badal — Interactive Wedding Suite',
      subtitle: 'Live Botanical Editorial Invitation with GSAP Motion & Wax Seal Reveal',
      category: 'UI & Creative',
      deliveryType: 'Live Client',
      year: '2026',
      role: 'Frontend Motion & UI Developer',
      duration: 'Live Production Site',
      summary:
        'Designed, animated, and deployed a luxury botanical wedding invitation live on dishawedsbadal.freedev.app — opening with a tappable bronze wax-seal envelope into GSAP-choreographed floral arches, event timelines, venue map integration, audio ambience, and a live countdown.',
      problem:
        'Static PDF wedding cards feel lifeless on mobile and lack real-time countdowns, interactive schedule chapters, or direct venue navigation.',
      architecture:
        'Built with semantic HTML, CSS custom borders/pavilion illustrations, Cormorant Garamond + Italianno + Montserrat editorial typography, and GSAP 3.12.5 + ScrollTrigger choreography paired with streaming audio.',
      highlights: [
        'Choreographed an interactive wax-seal envelope opening sequence transitioning smoothly into 4 numbered story chapters',
        'Crafted SVG botanical arch linework, CSS-drawn destination pavilion artwork, and live Days/Hours/Minutes/Seconds countdown',
        'Deployed live to dishawedsbadal.freedev.app with mobile responsiveness, ambient music playback, and Google Maps venue link',
      ],
      stack: ['HTML5 / CSS3', 'JavaScript', 'GSAP 3.12 + ScrollTrigger', 'SVG Line Art', 'Google Fonts', 'Live Hosting'],
      metrics: [
        { label: 'LIVE STATUS', value: 'Deployed' },
        { label: 'ANIMATION', value: 'GSAP 3.12' },
        { label: 'CHAPTERS', value: '4 Events' },
      ],
      accentColor: '#bd9690',
      images: [
        {
          src: '/showcase/dishawedsbadal-envelope.png',
          caption: 'Opening Gate — Interactive Sage Envelope & Bronze Wax Seal ("Something beautiful is unfolding.")',
        },
        {
          src: '/showcase/dishawedsbadal-arch.png',
          caption: 'Chapter 01 — Editorial SVG Botanical Arch & Cormorant + Italianno Typography',
        },
        {
          src: '/showcase/dishawedsbadal-countdown.png',
          caption: 'Live Real-Time Countdown — Days, Hours, Minutes & Seconds to Ceremony',
        },
      ],
      externalUrl: 'https://dishawedsbadal.freedev.app/',
      externalLabel: 'Visit Live Site',
    },
    {
      id: 'oneshot-amazon-ui',
      index: '13',
      title: 'ONESHOT SaaS & Amazon UI Architecture',
      subtitle: 'Responsive Multi-Grid E-Commerce & Isometric SaaS Product Landing',
      category: 'Web & Commerce',
      deliveryType: 'Engineering Build',
      year: '2025',
      role: 'Frontend UI Developer',
      duration: 'UI Engineering',
      summary:
        'Demonstrates pixel-disciplined frontend layout architecture across two contrasting web genres: an isometric cloud SaaS product landing page (ONESHOT) with diagonal section dividers and a high-density Amazon e-commerce storefront clone.',
      problem:
        'Mastering both dense multi-column retail merchandising grids and clean gradient-led SaaS marketing funnels requires strong CSS Grid/Flexbox precision.',
      architecture:
        'Engineered responsive CSS Grid & Flexbox layouts featuring custom gradient clip-paths, modular card matrices, navigation search bars, and zero-break mobile stacking.',
      highlights: [
        'Built ONESHOT SaaS feature showcase with purple-magenta gradient header, isometric 3D cloud graphics & 2-column feature grid',
        'Recreated Amazon multi-category retail homepage with location bar, category search, hero promo banner & 4-column deal cards',
        'Structured reusable card primitives ensuring consistent spacing, icon badges & responsive breakpoints',
      ],
      stack: ['HTML5', 'CSS3 Grid / Flexbox', 'Responsive Design', 'SaaS Landing UI', 'E-Commerce Merchandising'],
      metrics: [
        { label: 'LAYOUT MODES', value: 'SaaS + E-Com' },
        { label: 'GRID SYSTEM', value: 'CSS Grid' },
        { label: 'SCREENS', value: '2 Builds' },
      ],
      accentColor: '#d946ef',
      images: [
        {
          src: '/showcase/oneshot-saas.jpg',
          caption: 'ONESHOT — Isometric Cloud SaaS Product Landing & Feature Matrix',
        },
        {
          src: '/showcase/amazon-clone.jpg',
          caption: 'Amazon UI Clone — Multi-Card E-Commerce Storefront & Category Search',
        },
      ],
    },
  ] as ProjectItem[],

  experience: [
    {
      id: 'exp-founder',
      period: '2024 — PRESENT',
      role: 'Founder, Full-Stack Developer & Creative Brand Operator',
      company: 'Minimal Kicks (@minimal_kicks), Aastha Lining Works & Client Builds',
      type: 'Owned Ventures & Client Systems',
      location: 'Vadodara, Gujarat · Remote',
      summary:
        'Architecting live client websites, AI platforms, ERP/CRM systems, and e-commerce storefronts while solo-operating two active Instagram businesses — owning website code, Canva posters, vector logos, Reels editing, and WhatsApp sales.',
      achievements: [
        'Shipped live client commerce FixMyKicks Delhi (fixmykicks.netlify.app) alongside MinimalKicks (141+ pairs, 200+ orders, 4.8★) and Disha & Badal (dishawedsbadal.freedev.app)',
        'Engineered full-stack apps including CareerBridge AI (TanStack Start + AI placement), Dolphin Enterprise (3D Sign Studio + GST Billing ERP), CORE System Solution CRM, SankalpOps CEO Suite, and ExpensePro (Django)',
        'Designed client Canva poster campaigns (Indian House Coulsdon UK, Dolphin billboards), vector mascots, and edited Reels for @minimal_kicks & @aastha_lining_works',
      ],
      stack: ['React.js', 'TypeScript', 'TanStack Start', 'Python / Django', 'PHP / MySQL', 'Three.js / GSAP', 'Canva Pro'],
    },
    {
      id: 'exp-niktech',
      period: 'DEC 2024 — APR 2025',
      role: 'Full-Stack Developer',
      company: 'NikTech Solution',
      type: 'Full-Time Industry Experience',
      location: 'Vadodara, Gujarat',
      summary:
        'Designed and engineered responsive client websites and backend business modules at a Vadodara digital marketing and IT solutions agency.',
      achievements: [
        'Developed end-to-end responsive web applications managing both frontend UI and backend PHP/MySQL & REST API logic',
        'Built account management systems, automated client reminder workflows, and digital marketing analytics modules',
        'Implemented technical SEO optimization techniques to boost organic search visibility and website traffic',
        'Collaborated directly with designers and project stakeholders to elevate UX layouts and visual consistency',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'PHP', 'MySQL', 'REST APIs', 'SEO'],
    },
  ] as ExperienceItem[],
};
