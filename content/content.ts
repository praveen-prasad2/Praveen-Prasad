/**
 * All site content lives here: person, projects, jobs, ventures, testimonials and every line of UI copy.
 * (Long-form pages have their own files next to this one: blog.ts and service-pages.ts.)
 *
 * TODO markers show facts only Praveen can supply. Anything `null` is shown on the site as a labelled placeholder.
 */

export type Link = { label: string; href: string };

export type Project = {
  id: string;
  name: string;
  category: string;
  /** One line, for cards and meta descriptions. */
  summary: string;
  /** The problem as the client would say it. */
  problem: string;
  /** What Praveen built, in one line. */
  built: string;
  details: string[];
  /** Praveen's role. null = not supplied yet (labelled placeholder); undefined = not shown. */
  role?: string | null;
  stack: string[];
  url?: string;
  /** A real screenshot. Leave out when there is none. */
  image?: string;
  imageAlt?: string;
  testimonial?: string;
  /** Related service page. */
  service?: string;
};

export type Job = { role: string; org: string; orgFull: string; place: string; from: string; to: string; details: string[] };
export type Testimonial = { id: string; quote: string; name: string; role: string };
export type OfferDemo = 'app' | 'ai' | 'automation' | 'store';
export type StepVisual = 'plan' | 'design' | 'build' | 'launch';

/* ------------------------------------------------------------------ */
/* Site and person                                                     */
/* ------------------------------------------------------------------ */

export const SITE = {
  url: 'https://www.praveenprasad.in',
  domain: 'praveenprasad.in',
  title: 'Praveen Prasad | AI Full Stack Engineer in Kerala',
  description: 'Praveen Prasad is an AI full stack engineer in Kerala, India. He designs and builds web apps, SaaS products and AI tools for businesses. Send your idea.',
  keywords: ['AI full stack engineer Kerala', 'Full stack developer Kerala', 'Next.js developer Kerala', 'React developer Malappuram', 'AI developer Kerala', 'SaaS developer Kerala', 'Praveen Prasad'],
  locale: 'en_IN',
  themeColor: '#F5F7F9',
};

export const PERSON = {
  name: 'Praveen Prasad',
  role: 'AI Full Stack Engineer',
  location: 'Kerala, India',
  region: 'Kerala',
  status: 'Open to Full Stack / Frontend / AI product roles · Kerala, Bangalore, Remote, Dubai',
  email: 'praveenprasad2510@gmail.com',
  website: 'https://www.praveenprasad.in',
  education: { course: 'Diploma in Computer Engineering', school: 'Government Polytechnic College, Pala' },
  /** TODO: add a photo to /public (e.g. '/praveen.jpg') and set the path here. */
  photo: null as string | null,
  photoAlt: 'Praveen Prasad',
  resume: '/resume.pdf',
};

export const SOCIALS: Link[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/praveen-prasad-14764b231/' },
  { label: 'GitHub', href: 'https://github.com/praveen-prasad2' },
  { label: 'X', href: 'https://x.com/praveen_prasaad' },
  { label: 'Instagram', href: 'https://www.instagram.com/praveen_prasaad/' },
];

/* ------------------------------------------------------------------ */
/* Work                                                                */
/* ------------------------------------------------------------------ */

export const PROJECTS: Project[] = [
  {
    id: 'productshare',
    name: 'ProductShare',
    category: 'SaaS product',
    summary: 'Share a full product catalogue through one link.',
    problem: 'Businesses kept sending catalogues as images and PDFs.',
    built: 'One link that shares the full catalogue.',
    details: ['Catalogue builder for sellers', 'One shareable link per store that stays up to date', 'Payments with Razorpay', 'Image storage on AWS S3'],
    role: 'Founder',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Razorpay', 'AWS S3'],
    url: 'https://www.productshare.in',
    image: '/work/productshare.jpg',
    imageAlt: 'ProductShare home page with the headline “Your whole shop, one link away”',
    testimonial: 'hadi',
  },
  {
    id: 'dealerstaq',
    name: 'DealerStaq',
    category: 'Dealership software',
    summary: 'Dealership software for used-vehicle showrooms.',
    problem: 'Used-vehicle showrooms need stock and enquiries in one place.',
    built: 'Dealership software for inventory, enquiries and showroom workflows.',
    details: ['Vehicle stock management for cars and bikes', 'Sales tracking', 'Accounting module', 'Stock, sales and accounts in one place'],
    role: null, // TODO: your role on DealerStaq
    stack: ['Next.js', 'Node.js', 'MongoDB'],
    url: 'https://dealerstaq.com',
    image: '/work/dealerstaq.jpg',
    imageAlt: 'DealerStaq home page with the headline “Your dealership. One platform.”',
    service: 'ai-automation-kerala',
  },
  {
    id: 'beegains-academy',
    name: 'Beegains Academy',
    category: 'Learning platform',
    summary: 'A learning platform with an admin dashboard.',
    problem: 'A training academy needed to manage its courses online.',
    built: 'A 15+ page platform with an admin dashboard.',
    details: ['15+ page public learning site', 'Admin dashboard for courses and content', 'Scroll animation with GSAP and Lenis'],
    role: 'Built independently',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'GSAP'],
    url: 'https://beegainsacademy.com',
    image: '/work/academy.jpg',
    imageAlt: 'Beegains Academy home page with a course brochure on screen',
  },
  {
    id: 'rheinland-job-portal',
    name: 'Rheinland Consultancy',
    category: 'Job portal',
    summary: 'A job portal with accounts and real-time updates.',
    problem: 'Job seekers needed current openings.',
    built: 'A job portal with accounts and real-time updates.',
    details: ['Accounts for candidates and staff', 'Staff can create, edit and close job listings', 'Real-time job updates'],
    role: null, // TODO: your role on Rheinland
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    url: 'https://rheinlandconsultancy.com',
    image: '/work/rheinland.jpg',
    imageAlt: 'Rheinland Consultancy home page with a job search form',
    testimonial: 'paul',
  },
  {
    id: 'agentic-platform',
    name: 'Agentic Platform',
    category: 'AI agent builder',
    summary: 'An agent builder with a model and provider picker.',
    problem: 'Every new AI agent meant new code, a model picked by hand and no limit on what it could spend.',
    built: 'A builder for creating, testing and limiting AI agents.',
    details: ['Pick the provider and model for each agent', 'Write the agent’s instructions', 'Usage limits to keep costs predictable', 'Test an agent before launch'],
    stack: [],
    service: 'ai-automation-kerala',
  },
  {
    id: 'am-motors-used-car-fest',
    name: 'A.M. Motors Used Car Fest',
    category: 'Prebooking site and admin panel',
    summary: 'A prebooking site and admin panel for a car sale event.',
    problem: 'A dealership wanted customers to book before the fest, and staff to manage every booking in one place.',
    built: 'A prebooking site with an admin panel.',
    details: ['Online prebooking for customers', 'Admin panel to manage bookings', 'Hosted on Cloudflare'],
    stack: ['Next.js', 'Cloudflare'],
    service: 'ai-automation-kerala',
  },
  {
    id: 'stark-india',
    name: 'Stark India',
    category: 'Company website',
    summary: 'A company website.',
    problem: 'The company needed a website.',
    built: 'Website design and development.',
    details: ['Website design and development'],
    stack: [],
    // starkindia.com pointed to a domain-for-sale page on 29 Dec 2026, so it is not linked. TODO: confirm the address.
  },
  {
    id: 'zenith-drugstore',
    name: 'Zenith Drugstore',
    category: 'Medical supplies website',
    summary: 'A website for a surgical and hospital-supplies distributor in the UAE.',
    problem: 'A large product range had to be easy for clinic and hospital buyers to browse.',
    built: 'A website that presents the full range to clinics and hospitals.',
    details: ['Full product range organised for clinic and hospital buyers', 'Fast, responsive pages'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    url: 'https://www.zenithdrugstore.com',
    image: '/work/zenith.jpg',
    imageAlt: 'Zenith home page showing its building and the headline “UAE’s Trusted Partner For Surgical And Hospital Solutions”',
  },
];

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);

/** Word for word from the previous site. Do not edit the quotes. */
export const TESTIMONIALS: Testimonial[] = [
  { id: 'hadi', quote: 'Praveen translated a rough idea into a shipping SaaS product. Clean architecture, sharp UI, and zero hand-holding required.', name: 'Hadi Razal', role: 'Founder, Productshare' },
  { id: 'jibin', quote: 'Reliable engineer who thinks beyond tickets. He improved performance, ownership, and product polish on every project.', name: 'Jibin Jose', role: 'Manager, Aquanexx Marine' },
  { id: 'paul', quote: 'Professional, responsive, and design-aware. Our platform feels modern and trustworthy — exactly what we needed.', name: 'Paul Gopurathingal', role: 'Founder, Rheinland' },
];

export const JOBS: Job[] = [
  {
    role: 'Senior Frontend Developer',
    org: 'Beegains',
    orgFull: 'Beegains Technology Solutions',
    place: 'Malappuram',
    from: 'Oct 2024',
    to: 'present',
    details: ['Shipped 5+ production web apps with Next.js, React and Node.js', 'Built a reusable UI component system: ~30% faster development', 'Cut page loads by ~25%; built REST APIs and real-time data features'],
  },
  {
    role: 'Web Developer',
    org: 'Chimera',
    orgFull: 'Chimera',
    place: 'Trivandrum',
    from: 'Jun 2023',
    to: 'Oct 2024',
    details: ['Built SEO-optimized web apps that grew organic traffic by ~35%', 'Shipped accessible, cross-device UIs with lazy loading and code splitting'],
  },
];

export const STACK: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP'] },
  { group: 'Backend', items: ['Node.js', 'MongoDB', 'Firebase', 'Supabase'] },
  { group: 'AI', items: ['OpenAI API', 'Claude API'] },
  { group: 'Tools', items: ['n8n', 'Git', 'Docker', 'Figma'] },
];

/* ------------------------------------------------------------------ */
/* Home page                                                           */
/* ------------------------------------------------------------------ */

export const NAV: Link[] = [
  { label: 'Work', href: '/#work' },
  { label: 'How I build', href: '/#how-i-build' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

/** The bubble's story. The example shop, products and prices are made up for the illustration. */
export const STORY = {
  message: { before: 'I’m tired of ', words: ['sending', 'product', 'PDFs'], after: ' one by one' },
  plan: [
    { word: 'sending', feature: 'One link to share' },
    { word: 'PDFs', feature: 'Read the PDFs for me' },
    { word: 'product', feature: 'A tidy product list' },
  ],
  shop: {
    name: 'Your shop',
    live: 'Live',
    draft: 'Draft',
    path: '/your-shop',
    copy: 'Copy link',
    imported: 'Products filled in from catalogue.pdf',
    products: [
      { name: 'Floor lamp', price: '₹2,400', art: 'lamp' },
      { name: 'Wooden stool', price: '₹1,650', art: 'stool' },
      { name: 'Steel kettle', price: '₹980', art: 'kettle' },
    ],
  },
  layers: [
    { name: 'Screens', text: 'What customers see' },
    { name: 'AI', text: 'Reads the PDFs' },
    { name: 'API', text: 'Carries the data' },
    { name: 'Database', text: 'Keeps every product' },
    { name: 'Your idea', text: 'Still underneath' },
  ],
  nextIdea: 'Next: let customers search',
};

export const HOME = {
  cta: { primary: { label: 'Send your idea', href: '/#contact' }, secondary: { label: 'See my work', href: '/#work' } },
  hero: {
    title: ['Send me the idea.', 'I’ll build the product.'],
    text: 'I’m Praveen, an AI full stack engineer in Kerala. I design and build web apps, SaaS products and AI tools.',
    visualLabel: 'Example: the message “I’m tired of sending product PDFs one by one” has become a live online catalogue with one link to share.',
  },
  proof: {
    label: 'Experience at a glance',
    items: [
      { strong: '3+ years', text: 'experience' },
      { strong: '5+', text: 'production web apps' },
      { strong: 'Beegains', text: 'where I work now' },
    ],
  },
  how: {
    id: 'how-i-build',
    title: 'How your message becomes a live product',
    text: 'Four steps. You always know what happens next.',
    steps: [
      { visual: 'plan' as StepVisual, name: 'Understand', line: 'We turn your message into a clear plan.', text: 'I pick out what you really need and write it as a short list of features. You check the list before I design anything.', alt: 'The message bubble with three words marked. “Sending” becomes one link to share, “PDFs” becomes read the PDFs for me, and “product” becomes a tidy product list.' },
      { visual: 'design' as StepVisual, name: 'Design', line: 'You see it before I build it.', text: 'The list becomes a sketch, and the sketch becomes real screens. Changes are quick and cheap at this point.', alt: 'One screen shown half as a rough sketch and half as the finished catalogue design.' },
      { visual: 'build' as StepVisual, name: 'Build', line: 'I connect the screens, data and AI.', text: 'Behind every screen, a database keeps your information, an API moves it around, and AI does the slow reading.', alt: 'The catalogue tilted to show its layers: screens, AI, API and database, with the yellow idea bubble at the bottom.' },
      { visual: 'launch' as StepVisual, name: 'Launch', line: 'It goes live, then we improve it.', text: 'Your customers start using it. We see what helps them and plan the next change together.', alt: 'The finished catalogue marked Live, with a small new message suggesting the next improvement.' },
    ],
  },
  work: {
    id: 'work',
    title: 'Products I’ve built',
    text: 'Each one started with a problem somebody had.',
    featured: ['productshare', 'dealerstaq', 'beegains-academy', 'rheinland-job-portal'],
    also: ['stark-india', 'zenith-drugstore'],
    labels: { problem: 'Problem', built: 'What I built', role: 'My role', stack: 'Stack', visit: 'Visit', also: 'I also built', roleMissing: 'Placeholder: role to be confirmed', newTab: '(opens in a new tab)' },
  },
  offers: {
    id: 'services',
    title: 'What I can build for you',
    items: [
      { demo: 'app' as OfferDemo, name: 'Web apps and SaaS', text: 'Software your team or customers use in the browser. Bookings, stock, orders, accounts: whatever you now keep in notebooks and spreadsheets.', link: { label: 'Example: DealerStaq', href: '/projects/dealerstaq' } },
      { demo: 'ai' as OfferDemo, name: 'AI features and agents', text: 'AI that answers customers, reads documents or handles a task from start to finish, using your own information.', link: { label: 'About AI chatbots', href: '/ai-chatbot-development-kerala' } },
      { demo: 'automation' as OfferDemo, name: 'Business automation', text: 'The copying, reminding and reporting your team does every day, done by itself.', link: { label: 'About automation', href: '/ai-automation-kerala' } },
      { demo: 'store' as OfferDemo, name: 'Websites and online stores', text: 'A fast site that explains what you sell and makes it easy to buy or get in touch.', link: { label: 'Example: Zenith Drugstore', href: '/projects/zenith-drugstore' } },
    ],
    demos: {
      app: { title: 'Today’s bookings', rows: [['10:00', 'Car service', 'Done'], ['11:30', 'Oil change', 'Started'], ['14:00', 'Wheel check', 'New']], before: 'Started' },
      ai: { question: 'Do you deliver to Kochi?', answer: 'Yes. Delivery to Kochi takes two days.', source: 'From your delivery policy' },
      automation: { steps: ['New enquiry arrives', 'Added to your sheet', 'Reminder sent to you'] },
      store: { product: 'Wooden stool', price: '₹1,650', button: 'Add to cart', cart: 'Cart: 1', cartBefore: 'Cart: 0' },
    },
  },
  ventures: {
    id: 'ventures',
    title: 'Companies I’m building',
    items: [
      { name: 'Duoph Technologies', role: 'Co-founder', text: 'We help businesses with websites, apps, SEO and automation.', url: 'https://www.duoph.in', linkLabel: 'duoph.in' },
      { name: 'ProductShare', role: 'Founder', text: 'One link that shares your full product catalogue.', url: 'https://www.productshare.in', linkLabel: 'productshare.in' },
      { name: 'Orbit', role: 'Coming soon', text: 'My next product. The message is still being typed.' },
    ],
  },
  about: {
    id: 'about',
    title: 'About me',
    text: 'I’m a developer in Kerala, India. I started at Chimera in Trivandrum, building websites and app features. Today I’m a Senior Frontend Developer at Beegains, and I build my own products too. I like to understand the problem first, put a working version in front of people early, and then fix the details.',
    photoMissing: 'Placeholder: photo of Praveen',
    timelineLabel: 'Work history',
    stackLabel: 'What I work with',
    resume: 'Download resume',
  },
  testimonials: { id: 'testimonials', title: 'What people I’ve worked with say' },
  contact: {
    id: 'contact',
    title: 'What’s your idea?',
    text: 'Write it the way you would text a friend. Rough is fine.',
    fieldLabel: 'Your idea',
    placeholder: 'I need a way to…',
    send: 'Send',
    subject: 'An idea for you',
    hint: 'Send opens your email app with your message ready.',
    sent: 'Your email app should now be open. If it isn’t, copy my address below.',
    empty: 'Type your idea first, even one line.',
    emailLabel: 'Or email me',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Select the address to copy it',
    socialsLabel: 'Find me on',
  },
};

/* ------------------------------------------------------------------ */
/* Everything else                                                     */
/* ------------------------------------------------------------------ */

export const LABELS = {
  skip: 'Skip to content',
  home: 'Praveen Prasad, home',
  mainNav: 'Main',
  menu: 'Menu',
  footerNav: 'More pages',
  credit: 'Designed and built by Praveen Prasad in Kerala, India.',
};

export const FOOTER_LINKS: Link[] = [
  { label: 'All projects', href: '/projects' },
  { label: 'AI chatbots', href: '/ai-chatbot-development-kerala' },
  { label: 'AI automation', href: '/ai-automation-kerala' },
  { label: 'AI engineer in Trivandrum', href: '/ai-engineer-trivandrum' },
  { label: 'Blog', href: '/blog' },
  { label: 'Resume', href: '/resume' },
];

export const PAGES = {
  projects: {
    title: 'Projects | Praveen Prasad, AI Full Stack Engineer in Kerala',
    description: 'SaaS products, AI tools and client websites built by Praveen Prasad, an AI full stack engineer in Kerala.',
    h1: 'Projects',
    lead: 'Products and client sites I’ve built, and the problem behind each one.',
    back: 'All projects',
    more: 'More projects',
    related: 'Related service',
    problem: 'Problem',
    built: 'What I built',
    stack: 'Stack',
    live: 'Visit the site',
  },
  blog: {
    title: 'Blog | Praveen Prasad, AI Full Stack Engineer in Kerala',
    description: 'Notes on AI, automation and web development for businesses in Kerala.',
    h1: 'Blog',
    lead: 'Notes on AI, automation and web development for businesses in Kerala.',
    more: 'More posts',
    related: 'Related service',
    minRead: 'min read',
    by: 'By',
  },
  service: { steps: 'How it works', faq: 'Questions', projects: 'Related projects', posts: 'Related reading', others: 'Other services' },
  cta: { title: 'What’s your idea?', text: 'Send it the way you would text a friend. Rough is fine.', button: 'Send your idea' },
  resume: {
    title: 'Resume | Praveen Prasad, AI Full Stack Engineer',
    description: 'Resume of Praveen Prasad, AI Full Stack Engineer in Kerala, India.',
    print: 'Download PDF',
    experience: 'Experience',
    projects: 'Selected projects',
    skills: 'Skills',
    education: 'Education',
    ventures: 'Ventures',
  },
  notFound: { title: 'This page doesn’t exist', text: 'The link may be old. The home page has everything.', back: 'Go to the home page' },
  breadcrumb: 'Breadcrumb',
  home: 'Home',
};
