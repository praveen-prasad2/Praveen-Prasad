/**
 * The three service landing pages. Each is a page at /[slug] with its own title, description,
 * FAQ (emitted as FAQPage structured data) and links to related projects and blog posts.
 */

export type ServicePage = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: { heading: string; body: string[]; bullets?: string[] }[];
  steps: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  projects: string[];
  posts: string[];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'ai-chatbot-development-kerala',
    metaTitle: 'AI Chatbot Development in Kerala | WhatsApp & Website Bots – Praveen Prasad',
    metaDescription:
      'AI chatbot development in Kerala for WhatsApp and websites. Malayalam and English bots that answer customers, capture leads and book appointments. Based in Trivandrum.',
    eyebrow: 'AI chatbot development · Kerala',
    h1: 'AI Chatbot Development in Kerala',
    intro:
      'Your customers message you at all hours, in Malayalam and English, often with the same questions. I build AI chatbots for WhatsApp and websites that answer them instantly, collect their details, and pass the serious ones to your team, so you reply faster and stop losing leads at night.',
    sections: [
      {
        heading: 'What an AI chatbot can do for your business',
        body: [
          'A good chatbot is not a menu of buttons. It understands what the customer is actually asking, answers from your real information (prices, timings, stock, policies), and knows when to bring in a person.',
        ],
        bullets: [
          'Answer common questions on WhatsApp and your website, 24/7',
          'Reply in Malayalam, English, or the mix customers really use',
          'Capture name, phone number and requirement for every enquiry',
          'Book appointments, test drives or site visits',
          'Hand over to your staff with the full conversation when needed',
        ],
      },
      {
        heading: 'Built for how Kerala customers talk',
        body: [
          'Customers in Kerala switch between Malayalam, English and Manglish in the same message. Bots built for other markets often miss this. I build and test chatbots with real questions from your customers, so they understand the way people here actually type.',
          'Because I’m based in Trivandrum, we can work in Malayalam or English, in the same time zone, and meet in person if you’re in Kerala.',
        ],
      },
      {
        heading: 'WhatsApp chatbot or website chatbot?',
        body: [
          'Most Kerala businesses get the most value on WhatsApp, because that’s where customers already are. A website chatbot helps when people browse before they buy. Often the best answer is both, sharing the same knowledge, so customers get the same answer wherever they ask.',
        ],
      },
    ],
    steps: [
      { title: 'Free consultation', text: 'We look at the questions you get most and where the bot will save the most time.' },
      { title: 'Build & train', text: 'I build the bot on your real information and test it with real customer questions.' },
      { title: 'Launch on your channels', text: 'The bot goes live on WhatsApp, your website, or both.' },
      { title: 'Improve', text: 'We review conversations and keep improving the answers.' },
    ],
    faq: [
      {
        q: 'Can the chatbot work on my existing WhatsApp number?',
        a: 'Usually yes, through the official WhatsApp Business Platform. We check your current setup in the consultation and pick the right approach.',
      },
      {
        q: 'Will the chatbot give wrong answers?',
        a: 'The bot is set up to answer from your own information and to hand over to a person when it is unsure. We test it with real questions before launch and review conversations afterwards.',
      },
      {
        q: 'Do I need technical knowledge to manage it?',
        a: 'No. You tell me what changes, or update your information in a simple place we agree on, and the bot uses the latest details.',
      },
    ],
    projects: ['agentic-platform', 'productshare'],
    posts: ['whatsapp-ai-chatbot-guide-kerala-small-businesses', 'how-kerala-businesses-can-use-ai-in-2026'],
  },
  {
    slug: 'ai-automation-kerala',
    metaTitle: 'AI Automation Services in Kerala | AI Agents & Workflow Automation – Praveen Prasad',
    metaDescription:
      'AI automation services in Kerala. AI agents and workflow automation that follow up leads, update CRMs and sheets, and cut repetitive work. Trivandrum-based AI engineer.',
    eyebrow: 'AI automation services · Kerala',
    h1: 'AI Automation Services in Kerala',
    intro:
      'Every business has work that eats hours but needs little thinking: copying details between systems, chasing follow-ups, sending reminders, preparing the same report every week. I build AI agents and automations that do this work for you, so your team can spend its time on customers.',
    sections: [
      {
        heading: 'Tasks worth automating',
        body: ['A good first automation is something your team does every day, the same way, with the same tools. For example:'],
        bullets: [
          'Following up every new lead within minutes, not days',
          'Moving enquiries from WhatsApp, forms and email into your CRM or Google Sheets',
          'Sending payment, appointment and renewal reminders',
          'Summarising calls, emails or documents for your team',
          'Generating daily or weekly reports from your data',
        ],
      },
      {
        heading: 'AI agents that work inside your tools',
        body: [
          'An AI agent can read a message, decide what needs to happen, and take the next step in your systems, such as updating a record, creating a task or drafting a reply for approval. I build agents with clear limits and usage controls, so they stay predictable and within budget.',
          'I also add AI to software you already use, such as websites, CRMs and ERPs, instead of asking you to replace them.',
        ],
      },
      {
        heading: 'From business software to AI',
        body: [
          'Before focusing on AI, I built business software for Kerala companies, including showroom management with accounting, and ERP and point-of-sale systems with staff tracking. That background means the automation fits how your business really runs, not just how a demo looks.',
        ],
      },
    ],
    steps: [
      { title: 'Map the work', text: 'We list the repetitive tasks and pick the ones that save the most time.' },
      { title: 'Design the flow', text: 'I plan each step, including where a person stays in control.' },
      { title: 'Build & connect', text: 'I build the automation and connect it to your existing tools.' },
      { title: 'Measure & expand', text: 'We check the time saved and automate the next task.' },
    ],
    faq: [
      {
        q: 'Which tools can you connect?',
        a: 'Most tools with an API or integration, including Google Sheets, CRMs, WhatsApp, email, payment gateways and custom business software.',
      },
      {
        q: 'Will automation replace my staff?',
        a: 'The goal is to remove repetitive work so your staff can focus on customers and decisions. Important steps can always stay with a person.',
      },
      {
        q: 'How do I know it is worth it?',
        a: 'We start with one task where the time saved is easy to see, then decide on the next step based on real results.',
      },
    ],
    projects: ['agentic-platform', 'dealerstaq', 'am-motors-used-car-fest'],
    posts: ['how-kerala-businesses-can-use-ai-in-2026', 'ai-for-used-car-dealers-in-kerala'],
  },
  {
    slug: 'ai-engineer-trivandrum',
    metaTitle: 'AI Engineer in Trivandrum | Praveen Prasad – AI Developer, Kerala',
    metaDescription:
      'Praveen Prasad is an AI engineer in Trivandrum building AI chatbots, agents, LLM and RAG apps for businesses in Kerala. Malayalam and English. Free consultation.',
    eyebrow: 'AI engineer · Trivandrum',
    h1: 'AI Engineer in Trivandrum',
    intro:
      'I’m Praveen Prasad, an AI engineer and full-stack developer based in Trivandrum. I help businesses in Kerala and across India use AI where it actually pays off: chatbots, agents, automation and custom LLM apps, built properly and supported after launch.',
    sections: [
      {
        heading: 'Why work with an AI engineer in Trivandrum',
        body: ['Working with someone local makes a real difference for Kerala businesses:'],
        bullets: [
          'We can talk in Malayalam or English, whichever is easier for your team',
          'Same time zone, so questions get answered during your working day',
          'In-person meetings in Trivandrum and across Kerala when needed',
          'An understanding of how customers in Kerala buy and communicate',
        ],
      },
      {
        heading: 'LLM and RAG apps on your own data',
        body: [
          'Many businesses want AI that answers from their own documents, such as product catalogues, policies, manuals or past conversations. I build retrieval-augmented (RAG) apps that do exactly that, using OpenAI, Claude, or open-source models from Hugging Face when cost or privacy matters.',
        ],
      },
      {
        heading: 'Full-stack, not just a prototype',
        body: [
          'I spent 3+ years building production web apps with React and Next.js before focusing on AI. That means your AI feature comes with a proper interface, a reliable backend and a clean handover, not a demo that only works on my laptop.',
          'I’m also the co-founder of Duoph Technologies, and I share what I learn with students and junior developers through Beyond the Code.',
        ],
      },
    ],
    steps: [
      { title: 'Free consultation', text: 'We talk through your business and where AI could help.' },
      { title: 'Clear proposal', text: 'You get a plan with scope, timeline and cost before any work starts.' },
      { title: 'Build in steps', text: 'You see working progress regularly, not just at the end.' },
      { title: 'Launch & support', text: 'I launch it, train your team and stay available for improvements.' },
    ],
    faq: [
      { q: 'Do you work on-site in Trivandrum?', a: 'Yes, for clients in Trivandrum and across Kerala we can meet in person. Most work happens online.' },
      {
        q: 'Which AI models do you use?',
        a: 'OpenAI, Claude and open-source models from Hugging Face. I choose based on quality, cost and privacy for your use case.',
      },
      {
        q: 'Can you work with my existing developer or agency?',
        a: 'Yes. I can build the AI part and work alongside your existing team or website.',
      },
    ],
    projects: ['agentic-platform', 'productshare', 'am-motors-used-car-fest'],
    posts: ['how-to-choose-the-best-ai-engineer-in-kerala', 'how-kerala-businesses-can-use-ai-in-2026'],
  },
];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug)!;
