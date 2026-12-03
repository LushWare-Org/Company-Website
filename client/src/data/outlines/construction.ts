import type { PageOutline } from './types'

// Construction: general contractors, specialist subcontractors and developers. Market: smb (worldwide);
// integrations and commercial terms come from markets.ts.

export const constructionOutline: PageOutline = {
  path: '/industries/construction',
  market: 'smb',
  product: 'construction management software',
  whoFor:
    'Built for general contractors, specialist subcontractors and developers who run several projects at once and have outgrown spreadsheets and disconnected apps.',
  problems: {
    heading: 'What contractors and project managers tell us',
    intro: 'Margins in construction are thin, and most of them leak between the site and the office. This is how project and commercial managers describe it.',
    items: [
      { quote: 'We find out a job is over budget when it is too late.', detail: 'Costs, commitments and change orders are reconciled at month end, not as they happen.' },
      { quote: 'Site and office work from different drawings.', detail: 'Revisions, RFIs and approvals travel by email, so crews build from out-of-date information.' },
      { quote: 'Changes are agreed on site and never billed.', detail: 'Variations are approved verbally or in messages and are missing when the next payment claim goes out.' },
      { quote: 'Our daily reports are photos in a group chat.', detail: 'Labour, weather, deliveries, delays and progress are not recorded in a form anyone can search later.' },
      { quote: 'Subcontractor progress is a phone call.', detail: 'There is no shared view of what each trade has completed, what is blocked and what is next.' },
      { quote: 'Handover documents take weeks to collect.', detail: 'Snag lists, test certificates and manuals are gathered at the end instead of as work is finished.' },
    ],
  },
  features: {
    heading: 'Features, in contractor language',
    intro: 'The screens use the words on your contracts and sites: budgets, commitments, variations, RFIs, snags and payment claims.',
    items: [
      { term: 'Job costing & budgets', feature: 'Budget, committed and actual cost per cost code, updated daily, with forecast cost at completion.' },
      { term: 'Variations & change orders', feature: 'Changes logged on site with photos and approvals, priced, and carried into the next payment claim.' },
      { term: 'Daily site diary', feature: 'Labour, plant, deliveries, weather, delays and photos recorded on mobile, offline if needed.' },
      { term: 'Drawings & RFIs', feature: 'Current drawing revisions on every device, with RFIs tracked from question to answer.' },
      { term: 'Subcontractor management', feature: 'Scopes, progress, compliance documents and claims for every trade in one place.' },
      { term: 'Progress claims & payment applications', feature: 'Claims built from measured progress and approved variations, with retentions tracked.' },
      { term: 'Snag & punch lists', feature: 'Defects pinned to drawings with photos, owners and due dates, closed out before handover.' },
      { term: 'Safety inspections', feature: 'Inspections, toolbox talks and incident reports captured on site with follow-up actions.' },
    ],
  },
  proof: {
    kind: 'demo',
    heading: 'See a project run from budget to handover',
    intro: 'A walkthrough on a sample project with several trades, configured with your cost codes, approval steps and claim format.',
    steps: [
      'The project budget is set up by cost code and subcontract packages are committed against it.',
      'The site team records the daily diary and progress photos on mobile.',
      'A variation agreed on site is logged with photos, priced and approved.',
      'The month-end payment claim is built from measured progress and approved variations.',
      'Snags are closed out on drawings and the handover pack is generated from records already collected.',
    ],
  },
  guide: {
    heading: 'Choosing construction management software',
    intro:
      'Construction businesses usually run on a mix of spreadsheets, accounting software and messaging apps. That works for a few jobs, then breaks as the number of projects, trades and changes grows. Here is what to look for when you move to a system built around your projects.',
    sections: [
      {
        heading: 'One live view of cost',
        paragraphs: [
          'The most valuable report in construction is forecast cost at completion, per job, updated as things happen. That needs budgets, commitments, actual costs and approved changes in one place, linked to the same cost codes.',
          'Look for a system that shows where each job is heading this week, not only what was spent last month.',
        ],
      },
      {
        heading: 'Make the site the source of data',
        paragraphs: [
          'Records are only reliable if they are captured where the work happens. Mobile apps for diaries, photos, snags and inspections, working offline when signal is weak, replace end-of-week paperwork.',
        ],
      },
      {
        heading: 'Turn every change into revenue',
        paragraphs: [
          'Unbilled variations are one of the largest sources of lost margin. Changes should be recorded with evidence the moment they are agreed, priced and approved through a clear workflow, and pulled into the next payment claim automatically.',
        ],
      },
      {
        heading: 'Connect to accounting and existing tools',
        paragraphs: [
          'Construction software should exchange data with the accounting system you already use, instead of creating a second set of numbers. Drawings, models and documents from design teams should be readable on site without special software.',
        ],
      },
      {
        heading: 'Where AI and site technology help',
        paragraphs: [
          'Once the basics are in place, technology can do more of the checking: comparing site photos with the plan to track progress, flagging cost overruns early from trends, or building digital models of a project to test sequences before work starts.',
          'These are best added step by step, after the core project data is reliable.',
        ],
      },
    ],
  },
  related: [
    '/custom-software-development',
    '/solutions/mobile-apps',
    '/deep-tech/computer-vision-visual-intelligence',
    '/deep-tech/digital-twins-simulation-engineering',
    '/industries/commercial-hvac-mep',
  ],
  faq: [
    {
      question: 'What is construction management software?',
      answer:
        'It is software that runs the business side of construction projects in one place: budgets and job costing, variations, daily site records, drawings and RFIs, subcontractors, payment claims, snags and handover.',
    },
    {
      question: 'Is it an off-the-shelf product or built for us?',
      answer:
        'We build it around your projects, cost codes, approval steps and claim formats, starting with the parts that cost you most today and adding the rest in stages.',
    },
    {
      question: 'Does it work on site without a good signal?',
      answer:
        'Yes. The mobile app records diaries, photos, snags and inspections offline and syncs when the connection returns.',
    },
    {
      question: 'Can you use AI or computer vision on our projects?',
      answer:
        'Yes, once core project data is in place. Examples include tracking progress by comparing site photos with the plan, detecting safety issues in images and forecasting cost overruns from trends. We usually start with a short feasibility study.',
    },
  ],
  cta: {
    heading: 'See every project, cost and change in one place',
    text: 'Share how you run a project today and we will show you how it looks in one system, from budget to handover.',
  },
  inquiry: { topic: 'Construction Management Software', industry: 'Construction' },
}
