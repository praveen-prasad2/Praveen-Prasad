/**
 * Blog posts. Paragraphs support **bold** and [links](/path) — see components/ai/RichText.
 * Add a post by adding an object here; it appears on /blog, in the sitemap and gets its own page.
 */

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  readMinutes: number;
  tag: string;
  service: string; // related service page, for the call to action
  sections: { heading?: string; paragraphs?: string[]; bullets?: string[] }[];
};

export const POSTS: Post[] = [
  {
    slug: 'how-kerala-businesses-can-use-ai-in-2026',
    title: 'How Kerala Businesses Can Use AI in 2026',
    description:
      'Practical ways shops, clinics, dealers and service businesses in Kerala can use AI in 2026 to answer customers faster, follow up leads and cut repetitive work.',
    date: '2026-12-01',
    readMinutes: 6,
    tag: 'AI for business',
    service: '/ai-automation-kerala',
    sections: [
      {
        paragraphs: [
          'AI is no longer only for big tech companies. In 2026, a textile shop in Kochi, a clinic in Thrissur or a used car dealer in Trivandrum can use the same AI tools as large companies, often for the cost of a small monthly subscription. The question is not whether AI is useful, but **where it actually saves time and money for your business**.',
          'Here are the places where Kerala businesses usually see results first.',
        ],
      },
      {
        heading: '1. Answer customer messages instantly',
        paragraphs: [
          'Most enquiries in Kerala arrive on WhatsApp, often late in the evening, and many are the same questions: price, availability, timings, location. An AI chatbot can answer these in Malayalam and English within seconds, collect the customer’s details, and pass serious enquiries to your staff.',
          'If you only do one thing with AI this year, this is usually it. Read more in our [WhatsApp AI chatbot guide](/blog/whatsapp-ai-chatbot-guide-kerala-small-businesses).',
        ],
      },
      {
        heading: '2. Never miss a follow-up',
        paragraphs: [
          'Leads go cold when nobody calls back. AI automation can message every new lead immediately, remind your team to follow up, and update a Google Sheet or CRM automatically, so no enquiry is forgotten.',
        ],
      },
      {
        heading: '3. Remove repetitive office work',
        paragraphs: ['Look for tasks your staff do every day in the same way. Common examples:'],
        bullets: [
          'Copying details from WhatsApp or forms into spreadsheets',
          'Sending payment and appointment reminders',
          'Preparing daily sales or stock summaries',
          'Writing product descriptions and social media captions',
        ],
      },
      {
        heading: '4. Make your own information easier to use',
        paragraphs: [
          'Many businesses have years of knowledge in PDFs, price lists and old chats. An AI assistant built on this information can answer staff and customer questions accurately, instead of everyone asking the one person who knows.',
        ],
      },
      {
        heading: 'How to start without wasting money',
        paragraphs: [
          'Start small. Pick one task that takes real time every week, automate it, and measure what changes. Then do the next one. Avoid buying a big “AI platform” before you know what you need.',
          'Working with someone local helps too: you can explain things in Malayalam, meet in person, and get support in your own time zone. If you’d like help choosing, see [AI automation services in Kerala](/ai-automation-kerala) or [get in touch](/#contact) for a free consultation.',
        ],
      },
    ],
  },
  {
    slug: 'whatsapp-ai-chatbot-guide-kerala-small-businesses',
    title: 'WhatsApp AI Chatbot: A Guide for Kerala Small Businesses',
    description:
      'What a WhatsApp AI chatbot can do for a small business in Kerala, how Malayalam chatbots work, what affects the cost, and how to launch one the right way.',
    date: '2026-11-24',
    readMinutes: 7,
    tag: 'Chatbots',
    service: '/ai-chatbot-development-kerala',
    sections: [
      {
        paragraphs: [
          'For most small businesses in Kerala, WhatsApp is the shop counter. Customers ask prices, check stock, request locations and book appointments, all on WhatsApp. When replies are slow, they message the next shop. A **WhatsApp AI chatbot** fixes this by replying instantly, any time of day.',
        ],
      },
      {
        heading: 'What a WhatsApp AI chatbot can do',
        bullets: [
          'Answer common questions about prices, timings, stock and services',
          'Reply in Malayalam, English or Manglish',
          'Collect the customer’s name, number and requirement',
          'Book appointments, test drives or site visits',
          'Send the conversation to your staff when a person is needed',
        ],
      },
      {
        heading: 'Old chatbots vs AI chatbots',
        paragraphs: [
          'Older WhatsApp bots worked like a phone menu: “Press 1 for prices”. Customers rarely followed the menu. AI chatbots understand normal messages, like “ഈ മോഡലിന്റെ വില എത്രയാണ്?” or “is the white one still available”, and answer from your real information.',
        ],
      },
      {
        heading: 'Can it really understand Malayalam?',
        paragraphs: [
          'Modern AI models handle Malayalam well, including mixed Malayalam-English messages. The key is testing with real questions from your customers and giving the bot clear, accurate information about your business. A good setup also tells the bot to hand over to a person when it is not sure, instead of guessing.',
        ],
      },
      {
        heading: 'What affects the cost',
        paragraphs: ['Every chatbot is different, so the price depends mostly on:'],
        bullets: [
          'Whether it runs on WhatsApp, your website, or both',
          'How much information it needs to know',
          'Whether it books appointments or updates other systems such as a CRM',
          'How many conversations it handles each month (this drives the ongoing AI and WhatsApp costs)',
        ],
      },
      {
        heading: 'How to launch it the right way',
        paragraphs: [
          'Use the official WhatsApp Business Platform so your number stays safe. Start with your most common questions, launch, then review real conversations every week and improve the answers. Keep a person in the loop for complaints and large orders.',
          'I build Malayalam and English WhatsApp chatbots for businesses across Kerala. See [AI chatbot development in Kerala](/ai-chatbot-development-kerala) or [send me your requirement](/#contact) for a clear quote.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-choose-the-best-ai-engineer-in-kerala',
    title: 'Hiring an AI Engineer in Kerala: What to Look For',
    description:
      'How to choose the best AI engineer in Kerala for your business: the questions to ask, red flags to avoid, and why local experience in Malayalam and English matters.',
    date: '2026-11-17',
    readMinutes: 6,
    tag: 'Hiring',
    service: '/ai-engineer-trivandrum',
    sections: [
      {
        paragraphs: [
          'More people call themselves “AI experts” every month, which makes hiring harder. If you are a Kerala business looking for the best AI engineer for your project, these are the things that actually matter.',
        ],
      },
      {
        heading: '1. Real projects, not just demos',
        paragraphs: [
          'Ask to see work that is live and used by real people. A chatbot demo is easy; a chatbot that handles real customers every day is not. Look for someone who has shipped working software, not only experiments.',
        ],
      },
      {
        heading: '2. Software skills, not only AI skills',
        paragraphs: [
          'An AI feature still needs a website, an app, a database and a reliable server. An engineer who can only connect to an AI model will leave you with a prototype. Look for full-stack experience so the whole thing works end to end.',
        ],
      },
      {
        heading: '3. They start with your business, not the technology',
        paragraphs: [
          'A good AI engineer asks about your customers, your staff and your daily work before talking about models. If the first conversation is all jargon, be careful.',
        ],
      },
      {
        heading: '4. Clear costs, including running costs',
        paragraphs: [
          'AI projects have two costs: building it, and running it every month (AI usage, hosting, WhatsApp fees). Ask for both in writing. Ask what happens if usage grows, and whether limits can be set.',
        ],
      },
      {
        heading: '5. Local understanding',
        paragraphs: [
          'For Kerala businesses, an engineer who understands Malayalam, local customer habits and your time zone makes the project smoother. You can explain things in your own language and meet in person when needed.',
        ],
      },
      {
        heading: 'Questions to ask before hiring',
        bullets: [
          'Can you show me something similar you have built?',
          'What will it cost to build, and to run each month?',
          'What happens when the AI is unsure or wrong?',
          'Who owns the code and data at the end?',
          'How will you support it after launch?',
        ],
      },
      {
        paragraphs: [
          'I’m Praveen Prasad, an AI engineer and full-stack developer in Trivandrum. You can review [my projects](/projects), read about how I work as an [AI engineer in Trivandrum](/ai-engineer-trivandrum), and [ask me these questions directly](/#contact).',
        ],
      },
    ],
  },
  {
    slug: 'ai-for-used-car-dealers-in-kerala',
    title: 'AI for Used Car Dealers in Kerala',
    description:
      'How used car dealers in Kerala can use AI chatbots, lead follow-up automation and smarter showroom software to sell more cars with the same team.',
    date: '2026-11-10',
    readMinutes: 5,
    tag: 'Automobile',
    service: '/ai-automation-kerala',
    sections: [
      {
        paragraphs: [
          'The used car market in Kerala runs on enquiries. A single listing can bring dozens of calls and WhatsApp messages, and the dealer who replies first often gets the sale. AI helps dealers reply faster, follow up properly and keep the showroom organised.',
          'I’ve built software for this industry, including a [prebooking website and admin panel for a used car fest](/projects/am-motors-used-car-fest) and [Dealerstaq, a dealership management SaaS](/projects/dealerstaq).',
        ],
      },
      {
        heading: 'Answer every enquiry in seconds',
        paragraphs: [
          'An AI chatbot on WhatsApp and your website can tell customers which cars are available, share prices and details, and book a test drive, in Malayalam or English. Your sales team then speaks only to customers who are ready.',
        ],
      },
      {
        heading: 'Follow up every lead automatically',
        bullets: [
          'Send a message to every new lead within minutes',
          'Remind your team to call back interested buyers',
          'Notify customers when a matching car arrives',
          'Keep every lead in one place instead of many phones',
        ],
      },
      {
        heading: 'Run events and offers online',
        paragraphs: [
          'For used car fests and exchange melas, online prebooking lets customers reserve a slot or a car before the event, and gives your team a clear list to work from on the day.',
        ],
      },
      {
        heading: 'Know your numbers',
        paragraphs: [
          'Showroom software that links stock with accounts shows exactly what each car cost and earned. Add AI summaries on top, and you get a daily picture of the business without building reports by hand.',
          'If you run a dealership in Kerala and want to try this, see [AI automation services](/ai-automation-kerala) or [book a free consultation](/#contact).',
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
