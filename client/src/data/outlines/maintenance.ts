import type { PageOutline } from './types'

// HVAC / MEP maintenance management (CMMS for building services): asset register, PPM, reactive tickets
// under SLA, condition-based maintenance and client reporting. Market: commercialMep.

export const maintenanceOutline: PageOutline = {
  path: '/solutions/hvac-mep-maintenance-management',
  market: 'commercialMep',
  product: 'HVAC / MEP maintenance management software',
  whoFor:
    'Built for HVAC & MEP maintenance contractors, FM providers and in-house engineering teams who maintain building services across one or many sites.',
  problems: {
    heading: 'What maintenance managers tell us',
    intro: 'Whether the team maintains one hospital or two hundred retail sites, the same gaps come up in the first conversation.',
    items: [
      { quote: 'We do not know exactly what assets we maintain.', detail: 'Asset lists are incomplete spreadsheets copied from old handover files.' },
      { quote: 'PPM is planned in a spreadsheet and slips every month.', detail: 'Visits are scheduled by hand, missed visits are not visible until a client complains.' },
      { quote: 'Our evidence would not survive an audit.', detail: 'Readings, photos and sign-offs are spread across paper sheets and messaging groups.' },
      { quote: 'SLA timers start before anyone sees the ticket.', detail: 'Requests arrive by phone, email and BMS alarm, and nobody owns them until it is late.' },
      { quote: 'We service healthy equipment and miss failing equipment.', detail: 'Maintenance follows the calendar, not the condition of the asset.' },
      { quote: 'Client reports take days to build.', detail: 'PPM completion, SLA performance and costs are assembled by hand for every client, every month.' },
    ],
  },
  features: {
    heading: 'Features, in maintenance language',
    intro: 'The screens use the terms in your contracts and method statements: assets, PPM, SLAs, job cards and condition.',
    items: [
      { term: 'Asset register', feature: 'Every asset with location, specification, documents, warranty and full history, tagged with QR codes.' },
      { term: 'PPM scheduling', feature: 'Planned preventive maintenance calendars generated from the contract and asset class, assigned automatically.' },
      { term: 'Reactive tickets & SLAs', feature: 'Requests from portal, email, phone or BMS alarm with priority-based response and resolution timers.' },
      { term: 'Mobile job cards', feature: 'Checklists, readings, photos and client sign-off captured on site, online or offline.' },
      { term: 'Condition-based maintenance', feature: 'Work orders raised from runtime, readings and trends instead of fixed calendars.' },
      { term: 'Spares & stock', feature: 'Spare parts reserved per job, with van and store stock levels and reorder points.' },
      { term: 'Subcontractor work', feature: 'Specialist subcontractors receive, update and close their jobs in the same system.' },
      { term: 'Client portal & reports', feature: 'Clients see tickets, PPM completion and SLA performance live, with monthly reports generated automatically.' },
    ],
  },
  proof: {
    kind: 'demo',
    heading: 'See a maintenance contract run in one system',
    intro: 'A walkthrough on a sample portfolio of buildings, configured with your asset classes, PPM frequencies and SLA terms.',
    steps: [
      'The asset register is imported and each asset is tagged and ranked by criticality.',
      'The year’s PPM calendar is generated from the contract and assigned to technicians.',
      'A BMS alarm raises a reactive ticket and the SLA timer starts.',
      'The technician completes the job card with readings, photos and sign-off.',
      'The client’s monthly report is generated with PPM completion and SLA performance.',
    ],
  },
  related: [
    '/industries/commercial-hvac-mep',
    '/industries/industrial-hvac-mep',
    '/solutions/hvac-mep-service-software',
    '/solutions/predictive-maintenance',
  ],
  faq: [
    {
      question: 'What is HVAC / MEP maintenance management software?',
      answer:
        'It is software for maintaining building services: an asset register, planned preventive maintenance (PPM), reactive tickets under SLA, mobile job cards, spares and client reporting, in one system. It is often called a CMMS or CAFM.',
    },
    {
      question: 'How is it different from HVAC / MEP field service management software?',
      answer:
        'Field service management is built for service businesses that sell jobs to many customers: booking, dispatch, quoting and invoicing. Maintenance management is built for maintaining a defined set of assets under contracts or in-house: asset registers, PPM, SLAs and condition.',
    },
    {
      question: 'Can it connect to our BMS?',
      answer:
        'Yes. Alarms from building management systems can become tickets automatically, and runtime and readings can drive condition-based maintenance.',
    },
    {
      question: 'Can we import our existing asset and PPM data?',
      answer:
        'Yes. We import asset lists, PPM schedules and history from spreadsheets or your current system, and clean them up as part of the setup.',
    },
  ],
  cta: {
    heading: 'Put every asset, visit and SLA in one place',
    text: 'Share a sample asset list or contract and we will show you how it runs, from the asset register to the monthly client report.',
  },
  inquiry: { topic: 'HVAC / MEP Maintenance Management Software', industry: 'Commercial HVAC & MEP / Facilities Management' },
}
