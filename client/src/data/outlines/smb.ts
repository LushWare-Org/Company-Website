import type { PageOutline } from './types'

// Small and mid-sized businesses worldwide: custom software projects.

export const customSoftwareOutline: PageOutline = {
  path: '/custom-software-development',
  market: 'smb',
  product: 'custom software development',
  whoFor:
    'Built for start-ups, growing businesses and enterprises in North America, Europe, the Middle East and Asia-Pacific that have outgrown spreadsheets and off-the-shelf tools.',
  problems: {
    heading: 'What business owners tell us',
    intro: 'Founders, operations managers and finance leads describe the same moment when off-the-shelf stops working.',
    items: [
      { quote: 'We pay for eight subscriptions that don\'t talk to each other.', detail: 'Customer data is copied between CRM, invoicing, project and support tools by hand.' },
      { quote: 'The real process lives in a spreadsheet.', detail: 'Your most important workflow runs on a shared sheet one person understands.' },
      { quote: 'Per-user pricing grows faster than revenue.', detail: 'Every new hire adds another licence, and the features you need cost extra.' },
      { quote: 'No product does exactly what we do.', detail: 'Your competitive edge is the part no SaaS tool supports.' },
      { quote: 'Our last agency disappeared after launch.', detail: 'The system works until something breaks, and then nobody answers.' },
      { quote: 'Hiring developers in-house is slow and expensive.', detail: 'Recruiting a team takes months, and one developer is a single point of failure.' },
    ],
  },
  features: {
    heading: 'What we build, in plain terms',
    intro: 'No jargon: these are the systems growing businesses ask us for most.',
    items: [
      { term: 'CRM & AI automation', feature: 'Your existing CRM connected to WhatsApp, email and payments, with AI that qualifies leads and follows up, or a custom CRM when off-the-shelf does not fit.' },
      { term: 'Internal tools & admin panels', feature: 'Replace the spreadsheet: approvals, scheduling, stock, job tracking or whatever your team runs on.' },
      { term: 'Customer portals', feature: 'Let clients log in to see orders, documents, invoices and support tickets.' },
      { term: 'Web applications & portals', feature: 'Browser-based systems for customers, staff and partners, with APIs ready for a mobile app when you need one.' },
      { term: 'Enterprise & SaaS platforms', feature: 'Multi-user, multi-tenant systems with roles, audit trails, billing and the scale to grow into.' },
      { term: 'Real-time & cloud-native', feature: 'Live dashboards, messaging and event-driven services on scalable cloud infrastructure.' },
      { term: 'Automation & AI agents', feature: 'Chatbots, lead qualification, document processing and workflow automation that remove repetitive work.' },
      { term: 'Integrations', feature: 'Connect accounting, payments, email, WhatsApp and the tools you already pay for.' },
      { term: 'Managed hosting & support', feature: 'We host, monitor, patch and improve the system after launch — no handover and walk away.' },
    ],
  },
  proof: {
    kind: 'caseStudy',
    heading: 'Custom systems we have delivered',
    intro: 'A few of the platforms we have designed, built and keep running for clients. All are live.',
    projects: ['meetmemaldives', 'yomaldives', 'crownvoyages'],
  },
  guide: {
    heading: 'A buyer\'s guide to custom software development for SMBs',
    intro:
      'Custom software used to be something only large companies could afford. Today, small and mid-sized businesses commission custom CRMs, portals, internal tools and mobile apps routinely — often for less than the combined cost of the subscriptions they replace. Here is how to decide whether custom is right for you, and how to choose a development partner.',
    sections: [
      {
        heading: 'When custom software makes sense',
        paragraphs: [
          'Off-the-shelf software is the right answer when your process is standard: accounting, email, payroll. Custom software makes sense when the process that makes you money is not standard — when you are bending a generic tool around your workflow, paying for features you do not use, or running the core of the business on spreadsheets.',
          'A useful test: if you removed the spreadsheet or the workaround tomorrow, would the business stop? If yes, that process deserves proper software.',
        ],
      },
      {
        heading: 'Start with a focused first version',
        paragraphs: [
          'The most successful projects do not try to build everything at once. Define the one workflow that causes the most pain, build a first version that solves it well, and put it in front of real users within weeks. Feedback from real use is worth more than any specification document.',
          'We work in short increments with weekly demos, so you see working software early and can change priorities as you learn.',
        ],
      },
      {
        heading: 'Understand the commercial model',
        paragraphs: [
          'Traditional agencies quote a fixed price or bill hourly, take a large deposit and hand over the code at the end. That model puts the risk on you and often leaves you without support once the project closes.',
          'LushWare works differently: there is no upfront payment. We build the first version, and if it fits your business you continue on a managed pay-as-you-go plan that covers hosting, updates and support. You only commit once you have seen it working.',
        ],
      },
      {
        heading: 'Choosing an offshore development partner',
        paragraphs: [
          'Offshore development can give a growing business a full team — product, design, development, QA and DevOps — for the cost of one or two local hires. The risks are communication, time-zone gaps and quality. Ask any partner how often you will see working software, who your day-to-day contact is, how they handle security and data protection, and what happens after launch.',
          'From our base in Sri Lanka (UTC+5:30) we overlap the working day in Europe, the Middle East and Asia-Pacific, and schedule calls in North American mornings or evenings. You get written progress updates and a weekly demo.',
        ],
      },
      {
        heading: 'Plan for life after launch',
        paragraphs: [
          'Software is never finished. Operating systems update, integrations change and your business grows. Make sure hosting, monitoring, backups, security patches and small improvements are covered from day one, so the system keeps up with you instead of becoming the next thing you outgrow.',
        ],
      },
    ],
  },
  related: [
    '/industries/growing-businesses',
    '/solutions/ai-crm-optimization',
    '/solutions/ai-agents',
    '/solutions/mobile-apps',
    '/deep-tech',
    '/work',
  ],
  faq: [
    {
      question: 'Do you work with businesses outside Sri Lanka?',
      answer:
        'Yes. Most of our clients are international. We work remotely with businesses across North America, Europe, the Middle East and Asia-Pacific, with meetings in your time zone and written progress updates every working day.',
    },
    {
      question: 'Can you sign an NDA before we share our idea?',
      answer: 'Yes. We can sign an NDA before discovery on request.',
    },
    {
      question: 'What happens after launch?',
      answer:
        'We keep running it. Hosting, monitoring, updates, security patches and new features are part of the managed service, so you are never left with unsupported software.',
    },
    {
      question: 'Who owns the software and the data?',
      answer:
        'Your data is always yours and can be exported at any time. Ownership of the code and how it transfers is set out in writing before the build starts, so there are no surprises later.',
    },
    {
      question: 'Can you replace or take over an existing system?',
      answer:
        'Yes. We review the current system, its data and integrations first, then recommend whether to improve it or replace it step by step, migrating your data so the business keeps running during the switch.',
    },
    {
      question: 'Which technologies do you use?',
      answer:
        'Widely used, well-supported technologies, so any competent team can maintain the system: React and TypeScript for web applications, Node.js on the server, and Flutter or React Native for mobile apps, chosen per project.',
    },
    {
      question: 'How do we communicate during the project?',
      answer:
        'You get one day-to-day contact, written progress updates and a weekly demo of working software. Calls are scheduled in your time zone, and you can see and prioritise the backlog at any time.',
    },
  ],
  cta: {
    heading: 'Tell us the process that\'s holding you back',
    text: 'Describe the workflow or spreadsheet you would replace first, and we will scope a first version with you — no upfront payment.',
  },
  inquiry: { topic: 'Custom Software Development', industry: 'Custom Software / SMB' },
}

const smbDemo = (heading: string, intro: string, steps: string[]): PageOutline['proof'] => ({ kind: 'demo', heading, intro, steps })

export const aiAgentsOutline: PageOutline = {
  path: '/solutions/ai-agents',
  market: 'smb',
  product: 'an AI agent or chatbot',
  whoFor: 'Built for small and mid-sized businesses worldwide that want AI to answer customers, qualify leads and handle repetitive work.',
  problems: {
    heading: 'What business owners tell us',
    intro: 'The reasons teams ask us about AI agents are remarkably consistent.',
    items: [
      { quote: 'We answer the same ten questions all day.', detail: 'Staff spend hours on pricing, opening hours, order status and booking questions.' },
      { quote: 'Leads message at midnight and buy elsewhere by morning.', detail: 'Inquiries outside office hours go unanswered.' },
      { quote: 'Our chatbot just says "I don\'t understand".', detail: 'Rule-based bots frustrate customers and send everything to a human anyway.' },
      { quote: 'Data entry eats the team\'s week.', detail: 'Invoices, forms and emails are copied into systems by hand.' },
      { quote: 'I\'m worried AI will make things up.', detail: 'You need answers grounded in your own information, with a human in control.' },
      { quote: 'We don\'t know where to start with AI.', detail: 'There are many tools and no clear path from idea to working system.' },
    ],
  },
  features: {
    heading: 'AI features, in plain language',
    intro: 'What an AI agent actually does for your business.',
    items: [
      { term: '24/7 customer chat', feature: 'Answers on your website, WhatsApp or social channels using your own policies, prices and FAQs.' },
      { term: 'Lead qualification', feature: 'Asks the right questions, scores the lead and books a call or hands over to sales.' },
      { term: 'Order & booking status', feature: 'Looks up live data in your systems to answer "where is my order?" or change a booking.' },
      { term: 'Document processing', feature: 'Reads invoices, forms and emails and enters the data into your systems.' },
      { term: 'Human handover', feature: 'Passes the conversation to a person, with full context, whenever the AI is unsure.' },
      { term: 'Guardrails & logs', feature: 'Answers grounded in approved content, with every conversation logged and reviewable.' },
    ],
  },
  proof: smbDemo(
    'See an AI agent trained on your own content',
    'Share your FAQs or website and we will show you an AI agent answering your real customer questions, with handover to a human when needed.',
    [
      'A customer asks about pricing on WhatsApp; the agent answers from your approved price list.',
      'A new lead is qualified with a few questions and a call is booked in your calendar.',
      'An order-status question is answered from live data in your system.',
      'A complex request is handed to a team member with the full conversation attached.',
    ],
  ),
  related: [
    '/industries/growing-businesses',
    '/solutions/ai-crm-optimization',
    '/custom-software-development',
    '/deep-tech/advanced-nlp-multimodal-ai',
    '/industries/tourism-hospitality',
    '/solutions/ai-process-optimization',
  ],
  faq: [
    {
      question: 'What are AI Agents?',
      answer:
        'AI Agents are autonomous software programs that can perform tasks, make decisions, and interact with users or systems based on artificial intelligence algorithms.',
    },
    {
      question: 'What are AI Chatbots?',
      answer:
        'AI Chatbots are intelligent conversational agents that understand user inputs and provide automated responses, improving engagement and customer support.',
    },
    {
      question: 'How do AI solutions benefit my business?',
      answer:
        'AI Agents and Chatbots help streamline operations, enhance customer experience, automate repetitive tasks, and provide insights through data-driven intelligence.',
    },
    {
      question: 'Is my data secure with AI solutions?',
      answer:
        'Absolutely. We implement strict security protocols and compliance measures to protect all business and customer data handled by our AI systems.',
    },
  ],
  cta: {
    heading: 'Give your team their hours back',
    text: 'Tell us which questions or tasks take the most time and we will show you what an AI agent can take off your plate.',
  },
  inquiry: { topic: 'AI Agents & AI Chatbots', industry: 'AI Agents' },
}

export const mobileAppsOutline: PageOutline = {
  path: '/solutions/mobile-apps',
  market: 'smb',
  product: 'a mobile app',
  whoFor:
    'Built for small and mid-sized businesses in North America, Europe, the Middle East and Asia-Pacific that need iOS and Android apps for their customers, staff or field teams.',
  problems: {
    heading: 'What businesses tell us before building an app',
    intro: 'These are the reasons teams come to us for a mobile app.',
    items: [
      { quote: 'Our customers expect an app, and we don\'t have one.', detail: 'Competitors offer booking, ordering or loyalty in an app; you offer a phone number.' },
      { quote: 'Field staff still use paper forms.', detail: 'Job sheets, inspections and signatures are typed in again at the office.' },
      { quote: 'We were quoted twice — once for iOS, once for Android.', detail: 'Building two separate apps doubles the cost and the maintenance.' },
      { quote: 'The app has to work without signal.', detail: 'Staff work in basements, rural areas and on the road.' },
      { quote: 'Our last app was abandoned after launch.', detail: 'OS updates broke it and nobody maintained it.' },
      { quote: 'It needs to connect to our existing systems.', detail: 'An app that does not talk to your CRM, ERP or booking system just adds work.' },
    ],
  },
  features: {
    heading: 'App features, in plain terms',
    intro: 'What a business app typically needs to do.',
    items: [
      { term: 'iOS & Android from one build', feature: 'Cross-platform apps in Flutter or React Native that look and feel native, maintained as one codebase.' },
      { term: 'Bookings, orders & payments', feature: 'Let customers book, order and pay in a few taps.' },
      { term: 'Field forms & signatures', feature: 'Digital job sheets, checklists, photos and signatures for staff in the field.' },
      { term: 'Works offline', feature: 'Data captured without signal syncs automatically when back online.' },
      { term: 'Push notifications', feature: 'Reminders, offers and status updates sent straight to the phone.' },
      { term: 'Connected to your systems', feature: 'Integrated with your CRM, booking system, ERP or custom back office.' },
    ],
  },
  proof: smbDemo(
    'See a sample business app on your phone',
    'We will walk you through working sample apps — customer-facing and field-staff — so you can see what is possible before you scope your own.',
    [
      'A customer books and pays for a service in the app and gets a confirmation notification.',
      'A field technician opens the job offline, completes a checklist with photos and a signature.',
      'The data syncs to the back office and the customer receives an update.',
      'An app update is released to both iOS and Android from one codebase.',
    ],
  ),
  guide: {
    heading: 'A buyer\'s guide to mobile app development for businesses',
    intro:
      'A business app is no longer a project only large brands can afford. Small and mid-sized businesses commission customer apps, staff apps and field apps routinely. Most regrets come from decisions made in the first few weeks. Here is how to scope a first version, choose an approach and pick a development partner.',
    sections: [
      {
        heading: 'Decide who the app is for',
        paragraphs: [
          'Customer apps (booking, ordering, loyalty, account self-service) live or die on convenience: they must do one thing faster than your website or a phone call. Staff and field apps (job sheets, inspections, stock counts, approvals) are judged on reliability: they must work offline, on any phone, and save time every day.',
          'The two need different priorities, so start by naming the users and the one task they will do most often. That task is your first version.',
        ],
      },
      {
        heading: 'Native, cross-platform or a web app?',
        paragraphs: [
          'Cross-platform frameworks such as Flutter and React Native build iOS and Android apps from one codebase. For most business apps — forms, bookings, payments, dashboards, notifications — they look and feel native and cost far less to build and maintain than two separate apps.',
          'Fully native development (Swift for iOS, Kotlin for Android) earns its cost when the app depends on heavy graphics, advanced camera or Bluetooth hardware, or platform features the day they are released. If users only need occasional access and never work offline, a progressive web app can be enough, with no app store at all.',
        ],
      },
      {
        heading: 'What drives the cost of an app',
        paragraphs: [
          'The number of screens matters less than what happens behind them. Cost grows with user roles and permissions, offline sync, payments, integrations with existing systems, real-time features such as chat or live tracking, and the admin panel your team uses to manage content and users.',
          'Budget for the whole life of the app, not just the build: hosting, the Apple and Google developer accounts, updates for each new iOS and Android release, security patches and new features. An app nobody maintains stops working within a year or two of operating system updates.',
        ],
      },
      {
        heading: 'Plan the app store launch early',
        paragraphs: [
          'Apple and Google both review apps before they go live, and both have rules on privacy disclosures, account deletion, payments and content. Publish under your own developer accounts so you own the listing, the reviews and the download history — never under the agency\'s account.',
          'Internal staff apps can skip the public stores entirely through private distribution, such as Apple Business Manager or a managed Google Play store, which keeps them out of public search.',
        ],
      },
      {
        heading: 'Choosing an app development partner',
        paragraphs: [
          'Ask to install and use apps the team has built, not just see screenshots. Ask how often you will get a test build on your own phone, who owns the code and the store accounts, how they handle offline data and security, and what happens when the next iOS or Android version ships.',
          'At LushWare there is no upfront payment: we build the first version, you test it on your own devices, and if it fits you continue on a managed pay-as-you-go plan that covers hosting, store updates and support.',
        ],
      },
    ],
  },
  related: [
    '/industries/growing-businesses',
    '/custom-software-development',
    '/industries/field-service',
    '/solutions/warehouse-management',
  ],
  faq: [
    {
      question: 'Do you build apps for both iOS and Android?',
      answer:
        'Yes. We build cross-platform, so one codebase runs on iPhone and Android phones and tablets. When an app needs deep hardware or platform features, we build those parts natively.',
    },
    {
      question: 'Do you use Flutter or React Native?',
      answer:
        'Both. We choose per project: Flutter suits apps that need a consistent, highly branded interface on every device, and React Native suits apps that share code or skills with a React web app. We explain the recommendation during discovery.',
    },
    {
      question: 'Who owns the app, the code and the app store listings?',
      answer:
        'You do. The app is published under your own Apple App Store and Google Play developer accounts, so the listing, reviews and download history stay with your business.',
    },
    {
      question: 'Do you handle App Store and Google Play submission?',
      answer:
        'Yes. We prepare the store listings, privacy disclosures and screenshots, submit the app for review and handle any feedback from Apple or Google. Internal staff apps can be distributed privately instead of through the public stores.',
    },
    {
      question: 'Can the app work offline?',
      answer:
        'Yes. Field and staff apps can store jobs, forms, photos and signatures on the device and sync automatically when the connection returns.',
    },
    {
      question: 'Who maintains the app after launch?',
      answer:
        'We do, as part of the managed service: hosting, monitoring, updates for new iOS and Android versions, security patches and new features, so the app keeps working as phones and operating systems change.',
    },
    {
      question: 'Can you take over or rebuild an existing app?',
      answer:
        'Yes. We review the existing code, store accounts and backend first, then recommend whether to fix and continue or rebuild, with your data and store listings carried over.',
    },
  ],
  cta: {
    heading: 'Put your business in your customers\' pockets',
    text: 'Tell us who will use the app and what they need to do, and we will scope a first version for iOS and Android.',
  },
  inquiry: { topic: 'Mobile App Development', industry: 'Mobile Apps' },
}
