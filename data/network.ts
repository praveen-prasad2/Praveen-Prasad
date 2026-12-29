/**
 * THE NETWORK — every piece of content on the site lives in this file.
 *
 * Nodes are skills, projects, jobs and ventures. `connections` lists the ids a node links to; links are
 * undirected, so list each one once (on either end). Components never hold text: UI copy is in COPY.
 *
 * Where you have nothing real for an optional field, leave it out — empty fields are not shown.
 * `since` only orders the "Grow mode" replay. The years marked "estimate" below are guesses: correct them.
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type NodeType = 'core' | 'skill' | 'project' | 'experience' | 'venture' | 'learning' | 'ghost';
export type ClusterId = 'core' | 'frontend' | 'backend' | 'ai' | 'founder' | 'projects' | 'experience';
export type GrowStep = 2023 | 2024 | 2025 | 2026 | 'next';
export type FilterId = 'all' | 'frontend' | 'backend' | 'ai' | 'projects' | 'experience' | 'ventures';

export type NetworkNode = {
  id: string;
  label: string;
  type: NodeType;
  cluster: ClusterId;
  /** One line, shown in tooltips and cards. */
  description: string;
  /** Bullets for the detail panel ("What I built" for projects). */
  details?: string[];
  links?: { live?: string; github?: string };
  /** Shown as the node's date, e.g. "Jun 2023 – Oct 2024". Leave out when unknown. */
  year?: string;
  /** When the node joins the network in Grow mode. */
  since: GrowStep;
  connections: string[];
  /** Projects: what kind of product it is. */
  category?: string;
  /** Projects: the problem, in one line. */
  problem?: string;
  /** Projects: tools used that are not nodes of their own (shown as plain chips). */
  extraStack?: string[];
  /** Projects: a real screenshot, or a placeholder from /public/projects. */
  image?: string;
  imageAlt?: string;
  /** True when `image` is a placeholder rather than a real screenshot. */
  placeholder?: boolean;
  /** Ventures and experience: Praveen's role. */
  role?: string;
  org?: string;
  place?: string;
  /** A real client quote. */
  quote?: { text: string; name: string; role: string };
  /** Dim, slowly pulsing nodes: not built yet, or still being learned. */
  status?: 'coming-soon' | 'learning' | 'in-training';
  /** Extra filter chips this node belongs to (besides its cluster). */
  groups?: FilterId[];
  /** Related service page (internal link on the project page). */
  service?: string;
};

/* ------------------------------------------------------------------ */
/* Site and person                                                     */
/* ------------------------------------------------------------------ */

export const SITE = {
  url: 'https://www.praveenprasad.in',
  domain: 'praveenprasad.in',
  title: 'Praveen Prasad — Full Stack Developer in Kerala | React, Next.js, AI',
  description:
    'Full Stack Developer from Kerala building SaaS products and AI-powered apps with React, Next.js, Node.js and LLM APIs.',
  keywords: [
    'Full Stack Developer Kerala',
    'Next.js developer Kerala',
    'React developer Malappuram',
    'AI developer Kerala',
    'React developer Kerala',
    'SaaS developer Kerala',
    'Praveen Prasad',
  ],
  locale: 'en_IN',
  themeColor: '#05080A',
};

export const PERSON = {
  name: 'Praveen Prasad',
  role: 'Full Stack Developer',
  location: 'Kerala, India',
  region: 'Kerala',
  status: 'Open to Full Stack / Frontend / AI product roles · Kerala, Bangalore, Remote, Dubai',
  email: 'praveenprasad2510@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/praveen-prasad-14764b231/',
    github: 'https://github.com/praveen-prasad2',
    website: 'https://www.praveenprasad.in',
  },
  /** Extra profiles for the structured data (sameAs). */
  sameAs: ['https://www.instagram.com/praveen_prasaad/', 'https://x.com/praveen_prasaad'],
  alumniOf: 'Government Polytechnic College, Pala',
  /**
   * The "Download résumé" button. /resume is a printable page built from this file;
   * to serve a PDF instead, put it in /public (e.g. /public/resume.pdf) and change this to '/resume.pdf'.
   */
  resumeUrl: '/resume',
};

/* ------------------------------------------------------------------ */
/* Clusters and filters                                                */
/* ------------------------------------------------------------------ */

export const CLUSTERS: Record<ClusterId, { label: string; color: string }> = {
  core: { label: 'Praveen', color: '#F5F5F4' },
  frontend: { label: 'Frontend', color: '#3B82F6' },
  backend: { label: 'Backend', color: '#34D399' },
  ai: { label: 'AI', color: '#FB923C' },
  founder: { label: 'Founder', color: '#A78BFA' },
  projects: { label: 'Projects', color: '#F5F5F4' },
  experience: { label: 'Experience', color: '#E7E5E4' },
};

export const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'ai', label: 'AI' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'ventures', label: 'Ventures' },
];

export const TYPE_LABELS: Record<NodeType, string> = {
  core: 'Core',
  skill: 'Skill',
  project: 'Project',
  experience: 'Experience',
  venture: 'Venture',
  learning: 'Learning',
  ghost: 'In training',
};

/** Grow mode: the year scrubber's stops. */
export const GROW_STEPS: { step: GrowStep; label: string; caption: string }[] = [
  { step: 2023, label: '2023', caption: 'First job at Chimera. React, Next.js and the MERN stack.' },
  { step: 2024, label: '2024', caption: 'Senior Frontend at Beegains. Client projects attach to the network.' },
  { step: 2025, label: '2025', caption: 'The AI cluster grows: LLM APIs, agents and SaaS products.' },
  { step: 2026, label: '2026', caption: 'More products, and Orbit on the way.' },
  { step: 'next', label: 'Next', caption: 'Learning RAG. Next node: AI Engineer.' },
];

/* ------------------------------------------------------------------ */
/* Nodes                                                               */
/* ------------------------------------------------------------------ */

const skill = (id: string, label: string, cluster: ClusterId, description: string, since: GrowStep, connections: string[] = []): NetworkNode => ({
  id,
  label,
  type: 'skill',
  cluster,
  description,
  since,
  connections,
});

export const NODES: NetworkNode[] = [
  /* --- The centre --- */
  {
    id: 'praveen',
    label: 'Praveen Prasad',
    type: 'core',
    cluster: 'core',
    description: 'Full Stack Developer in Kerala. Every node here links back to this one.',
    since: 2023,
    connections: ['pala', 'chimera', 'beegains', 'duoph', 'productshare'],
  },

  /* --- Frontend cluster --- */
  skill('react', 'React', 'frontend', 'The component layer of every web app here.', 2023, ['javascript', 'nextjs']),
  skill('nextjs', 'Next.js', 'frontend', 'The framework behind most of the products in this network.', 2023, ['typescript', 'tailwind']),
  skill('typescript', 'TypeScript', 'frontend', 'Typed code across frontend and backend.', 2023, ['javascript']),
  skill('javascript', 'JavaScript', 'frontend', 'Where it all started, and still under everything.', 2023, ['nodejs']),
  skill('tailwind', 'Tailwind CSS', 'frontend', 'Design systems and fast, consistent UI.', 2023),
  skill('gsap', 'GSAP', 'frontend', 'Scroll and motion design for marketing sites.', 2024, ['lenis', 'react']),
  skill('lenis', 'Lenis', 'frontend', 'Smooth scrolling, paired with GSAP.', 2024),
  skill('framer-motion', 'Framer Motion', 'frontend', 'Small, physical UI animations in React.', 2024, ['react']),
  skill('threejs', 'Three.js', 'frontend', '3D on the web: this network is built with it.', 2025, ['javascript', 'react']),

  /* --- Backend cluster --- */
  skill('nodejs', 'Node.js', 'backend', 'Servers and APIs in JavaScript.', 2023, ['express']),
  skill('express', 'Express', 'backend', 'REST APIs on Node.js.', 2023, ['rest-apis']),
  skill('rest-apis', 'REST APIs', 'backend', 'APIs for web apps, dashboards and real-time data.', 2023, ['nextjs']),
  skill('mongodb', 'MongoDB', 'backend', 'Document database for SaaS and dashboards.', 2023, ['nodejs']),
  skill('firebase', 'Firebase', 'backend', 'Auth and real-time data.', 2024),
  skill('supabase', 'Supabase', 'backend', 'Postgres, auth and pgvector for retrieval.', 2025),
  skill('cloudflare', 'Cloudflare', 'backend', 'Hosting and edge delivery.', 2024, ['nextjs']),

  /* --- AI cluster --- */
  skill('openai-api', 'OpenAI API', 'ai', 'LLM features built on OpenAI models.', 2025, ['ai-agents', 'prompt-engineering']),
  skill('claude-api', 'Claude API', 'ai', 'LLM features built on Anthropic’s Claude.', 2025, ['ai-agents', 'prompt-engineering']),
  skill('hugging-face', 'Hugging Face', 'ai', 'Open models and datasets.', 2025, ['ai-agents']),
  skill('ai-agents', 'AI Agents', 'ai', 'Agents that use tools and act inside products.', 2025, ['agentic-workflows']),
  skill('agentic-workflows', 'Agentic Workflows', 'ai', 'Multi-step automations that hand work between agents.', 2025, ['n8n']),
  skill('prompt-engineering', 'Prompt Engineering', 'ai', 'Instructions that make models dependable.', 2025),
  skill('n8n', 'N8N', 'ai', 'Workflow automation that connects apps and AI.', 2025),
  {
    id: 'rag',
    label: 'RAG',
    type: 'learning',
    cluster: 'ai',
    description: 'Retrieval-augmented generation. Learning now: the “Ask the network” chat on this site is one.',
    details: ['Embeddings in Supabase pgvector', 'Retrieval over résumé and project notes', 'Answers grounded in sources'],
    since: 'next',
    status: 'learning',
    connections: ['supabase', 'claude-api', 'openai-api'],
  },
  {
    id: 'ai-engineer',
    label: 'AI Engineer — in training',
    type: 'ghost',
    cluster: 'ai',
    description: 'The next node: building toward an AI engineering role.',
    since: 'next',
    status: 'in-training',
    connections: ['rag'],
  },

  /* --- Experience (a time chain) --- */
  {
    id: 'pala',
    label: 'Govt. Polytechnic College Pala',
    type: 'experience',
    cluster: 'experience',
    description: 'Diploma in Computer Engineering. The origin node.',
    role: 'Diploma in Computer Engineering',
    org: 'Govt. Polytechnic College',
    place: 'Pala, Kottayam',
    details: ['Diploma in Computer Engineering', 'Followed by a MERN stack course to go full stack'],
    since: 2023,
    connections: ['chimera', 'javascript'],
  },
  {
    id: 'chimera',
    label: 'Chimera',
    type: 'experience',
    cluster: 'experience',
    description: 'Web Developer in Trivandrum.',
    role: 'Web Developer',
    org: 'Chimera',
    place: 'Trivandrum',
    year: 'Jun 2023 – Oct 2024',
    details: ['Built SEO-optimized web apps that grew organic traffic by ~35%', 'Shipped accessible, cross-device UIs with lazy loading and code splitting'],
    since: 2023,
    connections: ['beegains', 'react', 'nextjs', 'javascript'],
  },
  {
    id: 'beegains',
    label: 'Beegains',
    type: 'experience',
    cluster: 'experience',
    description: 'Senior Frontend Developer at Beegains Technology Solutions, Malappuram.',
    role: 'Senior Frontend Developer',
    org: 'Beegains Technology Solutions',
    place: 'Malappuram',
    year: 'Oct 2024 – Present',
    details: [
      'Shipped 5+ production web apps with Next.js, React and Node.js',
      'Built a reusable UI component system: ~30% faster development',
      'Cut page loads by ~25%; built REST APIs and real-time data features',
    ],
    since: 2024,
    connections: ['nextjs', 'react', 'nodejs', 'rest-apis', 'beegains-academy'],
  },

  /* --- Project hubs --- */
  {
    id: 'dealerstaq',
    label: 'Dealerstaq',
    type: 'project',
    cluster: 'projects',
    category: 'Dealership management SaaS',
    description: 'Dealership management SaaS for used car and bike showrooms.',
    problem: 'Used car and bike showrooms run stock, sales and accounts from notebooks and spreadsheets.',
    details: ['Vehicle stock management for cars and bikes', 'Sales tracking', 'Accounting module', 'Stock, sales and accounts in one place'],
    links: { live: 'https://dealerstaq.com' },
    since: 2025, // estimate
    connections: ['nextjs', 'nodejs', 'mongodb', 'ai-agents'],
    image: '/projects/dealerstaq.svg',
    imageAlt: 'Placeholder preview of the Dealerstaq dashboard',
    placeholder: true,
    service: '/ai-automation-kerala',
  },
  {
    id: 'productshare',
    label: 'ProductShare',
    type: 'project',
    cluster: 'projects',
    role: 'Founder',
    groups: ['ventures'],
    category: 'SaaS · Founder',
    description: 'Share a full product catalogue through one link.',
    problem: 'Small sellers send customers dozens of photos and price messages that go out of date.',
    details: ['Catalogue builder for sellers', 'One shareable link per store that stays up to date', 'Payments with Razorpay', 'Image storage on AWS S3'],
    links: { live: 'https://www.productshare.in' },
    extraStack: ['Razorpay', 'AWS S3'],
    since: 2025, // estimate
    connections: ['nextjs', 'typescript', 'tailwind'],
    image: '/uploads/projects/product-share.png',
    imageAlt: 'ProductShare, a product catalogue SaaS built by Praveen Prasad',
    quote: {
      text: 'Praveen translated a rough idea into a shipping SaaS product. Clean architecture, sharp UI, and zero hand-holding required.',
      name: 'Hadi Razal',
      role: 'Founder, ProductShare',
    },
  },
  {
    id: 'agentic-platform',
    label: 'Agentic Platform',
    type: 'project',
    cluster: 'projects',
    category: 'AI agent builder',
    description: 'An agent builder with a model and provider picker.',
    problem: 'Every new AI agent meant new code, a model picked by hand and no limit on what it could spend.',
    details: ['Pick the provider and model for each agent', 'Write the agent’s instructions', 'Usage limits to keep costs predictable', 'Test an agent before launch'],
    since: 2025, // estimate
    connections: ['ai-agents', 'agentic-workflows'], // TODO: add the stack it was built with.
    image: '/projects/agentic-platform.svg',
    imageAlt: 'Placeholder preview of the Agentic Platform agent builder',
    placeholder: true,
    service: '/ai-automation-kerala',
  },
  {
    id: 'beegains-academy',
    label: 'Beegains Academy',
    type: 'project',
    cluster: 'projects',
    category: 'Learning platform',
    description: 'Full-stack learning platform with an admin dashboard.',
    problem: 'The academy needed a public site for learners and a way to keep its courses current without a developer.',
    details: ['15+ page public learning site', 'Admin dashboard for courses and content', 'Scroll animation with GSAP and Lenis'],
    links: { live: 'https://beegainsacademy.com' },
    since: 2024, // estimate
    connections: ['nextjs', 'typescript', 'tailwind', 'mongodb', 'gsap', 'lenis'],
    image: '/uploads/projects/beegains-academy.png',
    imageAlt: 'Beegains Academy learning platform',
  },
  {
    id: 'rheinland-job-portal',
    label: 'Rheinland Job Portal',
    type: 'project',
    cluster: 'projects',
    category: 'Job portal',
    description: 'Job portal with sign-in and real-time job updates.',
    problem: 'A recruitment consultancy needed candidates to see openings the moment they were posted.',
    details: ['Authentication for candidates and staff', 'Create, edit and close job listings (CRUD)', 'Real-time job updates'],
    since: 2024, // estimate
    connections: ['nextjs', 'typescript', 'tailwind', 'firebase'],
    image: '/projects/rheinland.svg',
    imageAlt: 'Placeholder preview of the Rheinland Consultancy job portal',
    placeholder: true,
    quote: {
      text: 'Professional, responsive, and design-aware. Our platform feels modern and trustworthy — exactly what we needed.',
      name: 'Paul Gopurathingal',
      role: 'Founder, Rheinland',
    },
  },
  {
    id: 'am-motors-used-car-fest',
    label: 'A.M. Motors Used Car Fest',
    type: 'project',
    cluster: 'projects',
    category: 'Prebooking site & admin panel',
    description: 'Prebooking site and admin panel, hosted on Cloudflare.',
    problem: 'A dealership wanted customers to book before the fest, and staff to manage every booking in one place.',
    details: ['Online prebooking for customers', 'Admin panel to manage bookings', 'Hosted on Cloudflare'],
    since: 2024, // estimate
    connections: ['nextjs', 'cloudflare'],
    image: '/projects/am-motors.svg',
    imageAlt: 'Placeholder preview of the A.M. Motors Used Car Fest prebooking site',
    placeholder: true,
    service: '/ai-automation-kerala',
  },
  {
    id: 'stark-india',
    label: 'Stark India',
    type: 'project',
    cluster: 'projects',
    category: 'Corporate website',
    description: 'Corporate website for Stark India.',
    problem: 'The company needed a corporate website.', // TODO: one line on what Stark India needed.
    details: ['Website design and development'], // TODO: what you built.
    links: { live: 'https://starkindia.com' },
    since: 2024, // estimate
    connections: ['praveen'], // TODO: link the skills it was built with.
    image: '/projects/stark-india.svg',
    imageAlt: 'Placeholder preview of the Stark India corporate website',
    placeholder: true,
  },
  {
    id: 'zenith-drugstore',
    label: 'Zenith Drugstore',
    type: 'project',
    cluster: 'projects',
    category: 'E-commerce site',
    description: 'E-commerce site for a surgical and hospital-supplies distributor.',
    problem: 'A large product range had to be easy for clinic and hospital buyers to browse.',
    details: ['Full product range organised for clinic and hospital buyers', 'Fast, responsive storefront'],
    links: { live: 'https://www.zenithdrugstore.com' },
    since: 2024, // estimate
    connections: ['nextjs', 'typescript', 'tailwind'],
    image: '/uploads/projects/zenith.png',
    imageAlt: 'Zenith Drugstore e-commerce website',
  },

  /* --- Ventures --- */
  {
    id: 'duoph',
    label: 'Duoph Technologies',
    type: 'venture',
    cluster: 'founder',
    role: 'Co-founder',
    description: 'Web and app development, SEO and automation agency.',
    details: ['Web and app development', 'SEO', 'Automation'],
    links: { live: 'https://www.duoph.in' },
    since: 2024, // estimate
    connections: ['productshare', 'n8n'],
  },
  {
    id: 'orbit',
    label: 'Orbit',
    type: 'venture',
    cluster: 'founder',
    role: 'Founder',
    description: 'Coming soon. No connections yet.',
    status: 'coming-soon',
    since: 2026,
    connections: [],
  },
];

/* ------------------------------------------------------------------ */
/* Copy                                                                */
/* ------------------------------------------------------------------ */

export const COPY = {
  loader: {
    lines: ['initializing network...', 'loading {nodes} nodes...', 'connecting synapses...'],
    skip: 'Skip',
    status: 'Loading the network',
  },
  header: {
    home: 'Praveen Prasad, home',
    nav: [
      { label: 'Work', href: '#work' },
      { label: 'Experience', href: '#experience' },
      { label: 'Skills', href: '#skills' },
      { label: 'Contact', href: '#contact' },
    ],
    network: 'Network view',
    classic: 'Classic view',
    viewLabel: 'View',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    menu: 'Menu',
    close: 'Close',
  },
  hero: {
    label: 'Full Stack Developer · Kerala, India',
    headline: 'I build connected products.',
    sub: 'Web, SaaS and AI.',
    intro: '3+ years shipping React, Next.js and Node.js apps. Now building with AI agents and RAG.',
    explore: 'Explore the network',
    resume: 'Download résumé',
    hint: 'move your cursor to send signals · click any node',
    hintTouch: 'tap any node',
    classicHint: 'Switch to Network view to explore it in 3D',
    staticLabel: 'A map of Praveen’s skills, projects and jobs, drawn as a network.',
  },
  explore: {
    exit: 'Exit',
    filtersLabel: 'Show cluster',
    grow: 'Grow mode',
    growOff: 'Full network',
    scrubberLabel: 'Year',
    keys: '← → ↑ ↓ move · Enter open · Esc close · / ask',
    focused: 'Focused node',
    stage: 'Network of Praveen’s skills, projects, jobs and ventures. Use the arrow keys to move between connected nodes and Enter to open one.',
  },
  panel: {
    close: 'Close',
    problem: 'Problem',
    built: 'What I built',
    stack: 'Stack',
    details: 'Details',
    connected: 'Connected to',
    usedIn: 'Used in',
    live: 'Live site',
    code: 'Code',
    caseStudy: 'Case study',
    placeholder: 'Placeholder preview',
    comingSoon: 'Coming soon',
    learning: 'Learning',
    inTraining: 'In training',
  },
  ask: {
    button: 'Ask the network',
    title: 'Ask the network',
    intro: 'Ask about Praveen’s work, skills or availability. Answers come only from his résumé and project notes, and the nodes they use light up.',
    placeholder: 'e.g. What has Praveen built with Next.js?',
    send: 'Send',
    close: 'Close chat',
    suggestions: ['What has Praveen built with Next.js?', 'Does he have AI experience?', 'Is he open to remote roles?'],
    from: 'From',
    thinking: 'Thinking',
    errors: {
      rate: 'That’s a lot of questions! Please wait a minute and try again.',
      failed: 'The network couldn’t answer just now. Try again, or email Praveen.',
      short: 'Ask a slightly longer question.',
    },
    disclaimer: 'AI answers can be wrong. For anything important, email Praveen.',
  },
  contact: {
    id: 'contact',
    label: 'Contact',
    title: 'Add yourself to the network.',
    lead: 'Hiring, or have a product in mind? Send a message and a new node joins the network.',
    name: 'Name',
    email: 'Email',
    company: 'Company (optional)',
    message: 'Message',
    submit: 'Connect',
    sending: 'Connecting...',
    success: 'Connection established. I’ll reply within 24 hours.',
    error: 'Something went wrong. Please email me directly instead.',
    mailFallback: 'Opening your email app to send this message.',
    visitor: 'You',
    linksLabel: 'Or reach me directly',
    statusLabel: 'Status',
  },
  footer: {
    stats: { nodes: 'nodes', connections: 'connections', signals: 'signals fired this visit' },
    credit: 'Designed and built by Praveen Prasad · Next.js + Three.js',
    more: 'More',
    projects: 'All projects',
    blog: 'Blog',
  },
  classic: {
    about: {
      id: 'about',
      label: 'About',
      title: 'Full stack developer in Kerala, building SaaS and AI products',
      body: [
        'I’m Praveen Prasad, a full stack developer from Kerala, India. I build web apps and SaaS products end to end with React, Next.js, TypeScript and Node.js, from the interface to the API and the database.',
        'Today I’m a Senior Frontend Developer at Beegains in Malappuram, where I’ve shipped 5+ production apps. Outside work I co-founded Duoph Technologies and founded ProductShare.',
        'My focus now is AI: LLM APIs, AI agents, agentic workflows and RAG. If you are looking for a Next.js developer in Kerala or an AI developer who can ship the whole product, let’s talk.',
      ],
    },
    experience: { id: 'experience', label: 'Experience', title: 'Experience' },
    work: { id: 'work', label: 'Work', title: 'Projects', lead: 'SaaS products, platforms and client sites. Each one strengthened the network.', open: 'Open project' },
    skills: { id: 'skills', label: 'Skills', title: 'Skills', lead: 'Grouped by cluster. No progress bars: the projects show the depth.' },
    ventures: { id: 'ventures', label: 'Ventures', title: 'Ventures' },
  },
  pages: {
    projects: {
      title: 'Projects & Case Studies | Praveen Prasad, Full Stack Developer in Kerala',
      description: 'SaaS products, AI platforms and client websites built by Praveen Prasad, a full stack developer in Kerala.',
      h1: 'Projects',
      lead: 'Every project is a hub node in the network, linked to the skills it used.',
      back: 'Back to the network',
      more: 'More projects',
      related: 'Related service',
      quote: 'Client',
    },
    blog: {
      title: 'Blog | Praveen Prasad, AI and Full Stack Developer in Kerala',
      description: 'Notes on AI, automation and web development for businesses in Kerala.',
      h1: 'Blog',
      lead: 'Notes on AI, automation and web development for businesses in Kerala.',
      read: 'Read',
      more: 'More posts',
      related: 'Related service',
      minRead: 'min read',
      by: 'By',
    },
    service: {
      steps: 'How it works',
      faq: 'Questions',
      projects: 'Related projects',
      posts: 'Related reading',
      cta: 'Start a project',
      how: 'How it works',
      others: 'Other services',
    },
    cta: {
      title: 'Add yourself to the network.',
      text: 'Hiring, or have a product in mind? Send a message and I’ll reply within 24 hours.',
      button: 'Connect',
    },
    resume: {
      title: 'Résumé | Praveen Prasad, Full Stack Developer',
      description: 'Résumé of Praveen Prasad, Full Stack Developer in Kerala, India.',
      print: 'Save as PDF',
      experience: 'Experience',
      projects: 'Selected projects',
      skills: 'Skills',
      education: 'Education',
      ventures: 'Ventures',
    },
    notFound: { title: 'Signal lost', text: 'This node isn’t in the network.', back: 'Back to the network' },
    breadcrumb: 'Breadcrumb',
    home: 'Home',
  },
  labels: {
    skip: 'Skip to content',
    links: 'Links',
    stack: 'Stack',
    sources: 'Sources',
    suggestions: 'Example questions',
  },
};

export const CONTACT_LINKS = [
  { label: 'Email', href: `mailto:${PERSON.email}`, value: PERSON.email },
  { label: 'LinkedIn', href: PERSON.links.linkedin, value: 'in/praveen-prasad' },
  { label: 'GitHub', href: PERSON.links.github, value: 'praveen-prasad2' },
  { label: 'Website', href: PERSON.links.website, value: 'praveenprasad.in' },
];
