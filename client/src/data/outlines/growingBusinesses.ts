import type { PageOutline } from './types'

// Growing businesses (SMB) as an industry: retailers, distributors, service firms, agencies and
// professional practices. Market: smb (worldwide); integrations and commercial terms come from markets.ts.

export const growingBusinessesOutline: PageOutline = {
  path: '/industries/growing-businesses',
  market: 'smb',
  product: 'business software',
  whoFor:
    'Built for small and mid-sized businesses (retailers, distributors, service firms, agencies and professional practices) that have outgrown spreadsheets and disconnected apps.',
  problems: {
    heading: 'What business owners tell us',
    intro: 'Growth adds customers, staff and orders faster than it adds hours in the day. This is how owners and managers describe the strain.',
    items: [
      { quote: 'We run the business on spreadsheets and WhatsApp.', detail: 'Orders, customers and tasks live in files and chats that only one or two people really understand.' },
      { quote: 'Leads go cold because nobody follows up in time.', detail: 'Enquiries arrive by phone, email, web and social media, and there is no single list of who needs a reply.' },
      { quote: 'The same data is typed into three systems.', detail: 'Sales, stock, invoicing and delivery tools do not talk to each other, so staff re-key and errors creep in.' },
      { quote: 'I cannot see how the business is doing without asking around.', detail: 'Sales, cash, stock and workload figures are assembled by hand at the end of the month.' },
      { quote: 'Off-the-shelf software makes us work its way.', detail: 'Generic tools cover most of the job, but the parts that make your business different end up back in spreadsheets.' },
      { quote: 'We answer the same customer questions all day.', detail: 'Prices, availability, order status and opening hours take up time that should go to real work.' },
    ],
  },
  features: {
    heading: 'Features, in business owner language',
    intro: 'No jargon: the system is organised around customers, orders, jobs, stock, staff and money.',
    items: [
      { term: 'Business management system', feature: 'Customers, orders, stock, jobs and invoices in one system built around your process.' },
      { term: 'CRM & sales pipeline', feature: 'Every enquiry captured from web, email, phone and messaging, with follow-ups that do not get forgotten.' },
      { term: 'Workflow automation', feature: 'Approvals, reminders, documents and notifications that happen automatically instead of by memory.' },
      { term: 'AI agents & chatbots', feature: 'AI that answers common customer questions, qualifies leads and books appointments around the clock.' },
      { term: 'Customer & staff apps', feature: 'Mobile apps for customers to order and book, and for staff to work on the move.' },
      { term: 'Customer portal & online ordering', feature: 'Customers place orders, track status, download invoices and pay online without calling you.' },
      { term: 'Dashboards & reports', feature: 'Sales, cash, stock and workload on one screen, updated live, with the reports you send every month.' },
      { term: 'Integrations', feature: 'Connections to the accounting, payment and messaging tools you already use, so nothing is typed twice.' },
    ],
  },
  proof: {
    kind: 'caseStudy',
    heading: 'Built for growing businesses like yours',
    intro: 'Small and mid-sized businesses whose platforms we designed, built and keep running. All are live.',
    projects: ['islekey', 'dreamspeed', 'crownvoyages'],
  },
  guide: {
    heading: 'A guide to business software for growing companies',
    intro:
      'Most small businesses start with spreadsheets, an accounting package and a messaging app, and that works well for a while. Growth is what breaks it: more customers, more staff and more orders mean more re-keying, more missed follow-ups and less visibility. Here is how to decide what to change, and in what order.',
    sections: [
      {
        heading: 'When to move beyond spreadsheets',
        paragraphs: [
          'The signs are familiar: the same information is typed in several places, only one person knows how a key spreadsheet works, customers wait for answers, and month-end figures take days to assemble.',
          'If two or more of these apply, the cost of staying where you are is usually higher than the cost of a system built for how you work.',
        ],
      },
      {
        heading: 'Custom or off-the-shelf?',
        paragraphs: [
          'Off-the-shelf tools are the right choice for standard jobs such as accounting or email. Custom software makes sense for the processes that make your business different, where generic tools force workarounds.',
          'Often the best answer is both: keep the standard tools and connect them to a custom system that covers the rest.',
        ],
      },
      {
        heading: 'Start small and grow in stages',
        paragraphs: [
          'You do not need to replace everything at once. Start with the process that costs the most time or money (often enquiries and follow-ups, or orders and stock), prove the value, then add the next part.',
          'Delivering in short stages with regular demos keeps the system close to how your team actually works.',
        ],
      },
      {
        heading: 'Where AI helps a small business first',
        paragraphs: [
          'AI is most useful where work is repetitive: answering common customer questions, qualifying enquiries, drafting quotes and replies, and following up on time.',
          'It works best on top of clean customer and order data, which is another reason to get the core system right first.',
        ],
      },
      {
        heading: 'Plan for running costs, not only the build',
        paragraphs: [
          'Software needs hosting, updates, backups and support after launch. Ask for a predictable monthly cost that covers these, and make sure you can export your data at any time.',
        ],
      },
    ],
  },
  related: [
    '/custom-software-development',
    '/solutions/ai-crm-optimization',
    '/solutions/ai-agents',
    '/solutions/mobile-apps',
    '/work',
  ],
  faq: [
    {
      question: 'What kinds of businesses do you build software for?',
      answer:
        'Small and mid-sized businesses of most kinds, including retailers, distributors, travel and service companies, agencies and professional practices. What they share is a process that has outgrown spreadsheets and generic tools.',
    },
    {
      question: 'Do we have to replace the tools we already use?',
      answer:
        'No. We usually keep the tools that work, such as your accounting software, and connect them to a system that covers the rest of the business.',
    },
    {
      question: 'Can we start with just one part of the business?',
      answer:
        'Yes, and we recommend it. Start with the process that costs the most today, see the result, then add the next part in stages.',
    },
    {
      question: 'Is AI useful for a small business?',
      answer:
        'Yes, for repetitive work such as answering customer questions, qualifying enquiries, drafting replies and following up. We start with one clear use and measure the time it saves.',
    },
  ],
  cta: {
    heading: 'Run your growing business on one system',
    text: 'Tell us how the business runs today and where it hurts most. We will suggest a first step you can see working within weeks.',
  },
  inquiry: { topic: 'Software for Growing Businesses', industry: 'Small & Mid-Sized Business' },
}
