import type { PageOutline } from './types'

// AI-powered CRM optimization for sales-led SMBs worldwide (Salesforce, HubSpot, Zoho CRM, Pipedrive).
// Service definition: "LushWare – AI-Powered CRM Optimization Agency Services" (audit → integration →
// AI modules → BI → continuous optimization; Revenue / Retention / Operations modules).

export const aiCrmOutline: PageOutline = {
  path: '/solutions/ai-crm-optimization',
  market: 'smb',
  product: 'AI-Powered CRM optimization',
  whoFor:
    'Built for real estate agencies, insurance agencies, automotive dealers and detailers, marketing agencies and travel agencies worldwide that run on Salesforce, HubSpot, Zoho CRM or Pipedrive.',
  problems: {
    heading: 'What sales teams and agency owners tell us about their CRM',
    intro: 'The CRM is rarely the problem. How it is connected, used and automated usually is.',
    items: [
      { quote: 'We pay for a CRM nobody updates.', detail: 'Leads live in WhatsApp chats, inboxes and notebooks, so the pipeline is never accurate.' },
      { quote: 'Leads go cold before anyone replies.', detail: 'Inquiries from portals, ads and the website wait hours or days for a first response.' },
      { quote: 'Every lead gets the same attention.', detail: 'Sales time goes to people who will never buy while serious buyers slip away.' },
      { quote: 'We only notice a customer has left when the renewal is lost.', detail: 'There is no early warning for policies, service plans or repeat bookings at risk.' },
      { quote: 'Our sales forecast is a guess.', detail: 'Pipeline reports do not match what actually closes, so planning is guesswork.' },
      { quote: "The CRM doesn't talk to our other tools.", detail: 'Staff copy data between WhatsApp, email, payments and spreadsheets by hand.' },
    ],
  },
  features: {
    heading: 'What changes in your CRM, in plain terms',
    intro: 'The AI works inside the CRM your team already uses. These are the results sales and service teams notice first.',
    items: [
      { term: 'Instant replies to new inquiries', feature: 'An AI agent answers new leads in seconds on WhatsApp, email or web chat, asks qualifying questions and creates the lead in your CRM.' },
      { term: 'Lead scoring', feature: 'Every lead is scored on how likely it is to buy, based on your own past wins, so reps call the best ones first.' },
      { term: 'Follow-ups that never slip', feature: 'Personalised follow-up sequences run automatically until the lead replies, books or opts out.' },
      { term: 'Lost lead recovery', feature: 'Inactive and previously lost leads are found and re-engaged with a relevant offer.' },
      { term: 'Quotes in minutes', feature: 'Personalised quotations generated from CRM data, ready for one-click approval.' },
      { term: 'Renewal & churn alerts', feature: 'Customers likely to leave are flagged early, with a retention offer and a task for the account owner.' },
      { term: 'Customer 360°', feature: 'One profile with every conversation, purchase, payment and support request, plus segments for targeted campaigns.' },
      { term: 'Call & meeting summaries', feature: 'Calls and meetings are summarised, action items extracted and the CRM record updated for you.' },
      { term: 'Payment reminders & scheduling', feature: 'Automatic payment reminders and appointment booking, synced with the CRM and your calendar.' },
      { term: 'Revenue forecast & dashboards', feature: 'Sales forecasts from pipeline and history, plus customer, financial and team performance dashboards.' },
    ],
  },
  proof: {
    kind: 'demo',
    heading: 'See the AI modules running on a CRM like yours',
    intro:
      "Using a sandbox copy of Salesforce, HubSpot, Zoho CRM or Pipedrive, we walk through a lead's journey with the AI modules switched on.",
    steps: [
      'A new inquiry arrives on WhatsApp late at night; the AI agent answers, asks qualifying questions and creates the lead in the CRM.',
      'The lead is scored against past wins and routed to the right salesperson with a suggested next step.',
      'A personalised quotation is drafted from CRM data and sent after one-click approval.',
      'An existing customer showing churn signals receives a retention offer, and the account owner gets a task.',
      'The pipeline dashboard updates the revenue forecast for the month.',
    ],
  },
  guide: {
    heading: "A buyer's guide to AI-Powered CRM optimization",
    intro:
      'Most businesses already own a capable CRM. What they lack is a CRM that is connected to the channels customers actually use, filled with clean data and doing the repetitive work automatically. Here is how to get there without replacing the system your team knows.',
    sections: [
      {
        heading: 'Optimize before you replace',
        paragraphs: [
          'Switching CRM is expensive and disruptive: data migration, retraining and months of lost momentum. In most cases Salesforce, HubSpot, Zoho CRM or Pipedrive can do what you need once it is connected to WhatsApp, email, your website and payment system, and once the busywork is automated.',
          'Replacing the CRM makes sense only when it truly cannot model your process. A CRM business audit tells you which situation you are in before you spend money.',
        ],
      },
      {
        heading: 'Start with revenue, then retention, then operations',
        paragraphs: [
          'Revenue growth modules (fast inquiry handling, lead scoring and automated follow-ups) pay back fastest because they act on leads you are already paying to generate. That is why we build them first.',
          'Retention comes next: a 360° customer profile, segmentation and churn prediction protect the revenue you already have. Operational modules (AI customer support, scheduling, workflow automation and CRM data cleaning) then reduce the cost of running the business.',
        ],
      },
      {
        heading: 'Data quality decides how good the AI is',
        paragraphs: [
          'Lead scoring and churn prediction learn from your history. Duplicate contacts, missing stages and deals that were never closed in the CRM all make predictions worse. The audit measures data quality, and cleaning and deduplication are part of the work, so the AI improves as the data does.',
        ],
      },
      {
        heading: 'What it looks like in your industry',
        paragraphs: [
          'Real estate agents use it to answer portal inquiries instantly, match buyers to listings and follow up after viewings. Insurance agents use it for renewal reminders, cross-selling additional cover and spotting policies at risk of lapsing. Automotive dealers and detailers use it for test-drive and service booking, service reminders and repeat-visit offers.',
          'Marketing and advertising agencies use it to qualify new-business inquiries, forecast retainers and spot clients at risk. Travel agencies use it to reply to trip inquiries, generate personalised quotations and bring past travellers back for their next holiday.',
        ],
      },
      {
        heading: 'Keep people in control',
        paragraphs: [
          'Good AI CRM automation has guardrails. Answers come from your approved prices, policies and listings; anything sensitive, such as a discount or a quotation, can require a human approval; and every message the AI sends is logged in the CRM. You decide what is fully automatic and what needs a person.',
        ],
      },
      {
        heading: 'Choosing an AI-Powered CRM optimization partner',
        paragraphs: [
          'Ask whether they will work inside your existing CRM or push you onto a new platform, how they measure results, who owns the automations and data, and how the AI is monitored and improved after launch. Optimization is continuous: buyer behaviour and your offers change, and the agents should change with them.',
          'At LushWare there is no upfront payment: we start with the audit and build the first modules, and if they work for your business you continue on a managed pay-as-you-go plan that covers hosting, monitoring and ongoing optimization.',
        ],
      },
    ],
  },
  related: [
    '/custom-software-development',
    '/solutions/ai-agents',
    '/solutions/bpm',
    '/solutions/travel-agency-software',
  ],
  faq: [
    {
      question: 'What is AI-Powered CRM optimization?',
      answer:
        'It is the work of making your existing CRM bring in more revenue with less manual effort: connecting it to WhatsApp, email, your website and payments, cleaning its data, and adding AI agents that qualify leads, follow up, predict churn, forecast revenue and automate routine tasks.',
    },
    {
      question: 'Which CRMs do you work with?',
      answer:
        'Most often Salesforce, HubSpot, Zoho CRM and Pipedrive. If you use another CRM with an API, we review it during the audit and confirm what can be connected and automated.',
    },
    {
      question: 'Do we need to switch to a new CRM?',
      answer:
        'No. We optimize the CRM you already use, so your team keeps the system and data they know. We only recommend a change if the audit shows your CRM cannot support your process.',
    },
    {
      question: 'Which AI module should we start with?',
      answer:
        'Usually Revenue Growth Intelligence: AI inquiry handling, lead scoring and qualification, automated follow-ups and pipeline intelligence. It works on leads you already generate, so results show quickly. The Customer Retention and Operational Efficiency modules follow.',
    },
    {
      question: 'Will the AI message customers without our approval?',
      answer:
        'Only where you allow it. You choose which actions run automatically and which need a person to approve, such as quotations or discounts. Every AI message and action is logged in the CRM.',
    },
    {
      question: 'Our CRM data is messy. Can you still help?',
      answer:
        'Yes, and that is common. The audit measures data quality, and duplicates, missing fields and pipeline stages are cleaned up as part of the work, so lead scoring and forecasts get more accurate over time.',
    },
  ],
  cta: {
    heading: 'Get more revenue from the CRM you already pay for',
    text: 'Tell us which CRM you use and where leads slip through, and we will start with a CRM business audit — no upfront payment.',
  },
  inquiry: { topic: 'AI-Powered CRM Optimization', industry: 'AI-Powered CRM Optimization' },
}
