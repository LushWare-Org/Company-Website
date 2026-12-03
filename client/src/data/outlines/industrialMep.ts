import type { PageOutline } from './types'

// Industrial HVAC & MEP: plant utilities in factories, data centres, pharma, cold storage and process
// facilities. Market: industrial (worldwide); integrations and standards come from markets.ts.

export const industrialMepOutline: PageOutline = {
  path: '/industries/industrial-hvac-mep',
  market: 'industrial',
  product: 'industrial HVAC & MEP software',
  whoFor:
    'Built for industrial HVAC & MEP contractors, plant engineering teams and facility operators running factories, data centres, pharmaceutical plants, cold storage and process facilities.',
  problems: {
    heading: 'What plant engineers and industrial MEP contractors tell us',
    intro:
      'In an industrial site, HVAC and utilities are not comfort systems: they keep production, products and people within specification. This is how engineering managers describe the gaps.',
    items: [
      { quote: 'A chiller trip stops production, not just the air conditioning.', detail: 'Process cooling, cleanroom HVAC and compressed air are production-critical, yet failures are still noticed by operators before any monitoring raises them.' },
      { quote: 'Energy is our biggest cost we cannot explain.', detail: 'Chillers, compressors and pumps run at fixed setpoints, with no view of which plant item wastes energy or when.' },
      { quote: 'Environmental records take days to assemble for an audit.', detail: 'Temperature, humidity and pressure readings, calibrations and deviations sit in separate logs and spreadsheets.' },
      { quote: 'We service some assets too often and miss others.', detail: 'Maintenance follows the calendar, not the condition of the equipment, so effort and failures are both higher than they need to be.' },
      { quote: 'Shutdowns are planned on spreadsheets.', detail: 'Scope, permits, isolations, contractor crews and punch lists for planned shutdowns are tracked by hand.' },
      { quote: 'The BMS, SCADA and maintenance system do not talk.', detail: 'Alarms appear in one system and work orders live in another, so someone has to notice and re-key every event.' },
    ],
  },
  features: {
    heading: 'Features, in plant engineering language',
    intro: 'The screens use the terms your engineers already use: utilities, criticality, condition, permits, isolations and deviations.',
    items: [
      { term: 'Critical utility monitoring', feature: 'Live condition of chillers, cooling towers, AHUs, boilers, compressors and pumps, with alarms routed to the on-call engineer.' },
      { term: 'Condition-based maintenance', feature: 'Work orders triggered by runtime, vibration, temperature and efficiency trends instead of fixed calendars.' },
      { term: 'Energy & efficiency analytics', feature: 'Efficiency and specific energy per plant item and per line, with waste ranked by cost so the biggest savings come first.' },
      { term: 'Environmental records', feature: 'Temperature, humidity and pressure differential logged continuously, with deviation workflows and complete history for audits.' },
      { term: 'Shutdown & turnaround planning', feature: 'Scope, permits, isolations, contractor crews and punch lists for planned shutdowns in one plan, tracked day by day.' },
      { term: 'Permit to work & isolations', feature: 'Digital permits and lockout/tagout records linked to the asset and the job.' },
      { term: 'Alarm-to-work-order', feature: 'Alarms from building and process control systems become prioritised work orders with the asset history attached.' },
      { term: 'Asset register & critical spares', feature: 'Criticality ranking, critical spares and full maintenance history for every asset.' },
    ],
  },
  proof: {
    kind: 'demo',
    heading: 'See a plant utility system run end to end',
    intro:
      'A walkthrough on a sample site with chilled water, compressed air and cleanroom HVAC, configured with your own asset list and alarm priorities.',
    steps: [
      'The plant asset register is imported and each chiller, compressor and AHU is ranked by criticality.',
      'Live readings start flowing from the BMS or gateway; efficiency and energy per asset appear on the dashboard.',
      'A rising vibration trend on a chilled water pump raises a condition-based work order before it fails.',
      'A cleanroom pressure deviation opens a deviation record with the readings attached.',
      'A planned shutdown is scheduled with permits, isolations and contractor crews, and closed out with a punch list.',
    ],
  },
  guide: {
    heading: 'Choosing software for industrial HVAC & MEP',
    intro:
      'Industrial HVAC and MEP systems decide whether a plant can produce: process cooling, compressed air, steam, cleanroom air and power distribution are all production assets. Generic building maintenance tools treat them as comfort systems. Here is what to look for in software built for industrial sites.',
    sections: [
      {
        heading: 'Treat utilities as production assets',
        paragraphs: [
          'Start with criticality. Rank every chiller, compressor, AHU and pump by what happens to production, product quality and safety if it fails. Monitoring, spares and maintenance effort then follow the ranking instead of being spread evenly.',
          'The software should show the impact of an alarm in production terms (which line, room or process is affected) so the right people react first.',
        ],
      },
      {
        heading: 'From calendar to condition-based maintenance',
        paragraphs: [
          'Calendar maintenance over-services healthy equipment and still misses failures that develop between visits. Condition-based maintenance uses runtime, vibration, temperature and efficiency trends to decide when work is needed.',
          'Begin with the assets where a failure costs most, prove the approach there, then extend it. Predictive models can be added once enough condition history exists.',
        ],
      },
      {
        heading: 'Measure energy per asset, not per bill',
        paragraphs: [
          'A monthly utility bill cannot tell you which chiller or compressor wastes energy. Sub-metering and live efficiency per asset can, and ranking the waste by cost turns energy work into a clear list of actions.',
          'The same data shows the effect of every change, from a new setpoint to a replaced component, so savings are measured rather than estimated.',
        ],
      },
      {
        heading: 'Connect the systems you already run',
        paragraphs: [
          'Most sites already have a BMS, SCADA or PLCs, a maintenance system and an ERP. The right platform reads from them over the protocols the plant already uses and fills the gaps, instead of forcing a full replacement.',
          'Where equipment has no data connection, retrofit sensors and gateways can bring it online without changing the controls.',
        ],
      },
      {
        heading: 'Start with one plant room',
        paragraphs: [
          'A focused pilot on one plant room or utility system shows results quickly and builds trust with operations. Once it works, the same configuration rolls out to other systems and sites.',
        ],
      },
    ],
  },
  related: [
    '/industries/commercial-hvac-mep',
    '/industries/manufacturing',
    '/solutions/predictive-maintenance',
    '/solutions/iot-product-development',
    '/deep-tech/digital-twins-simulation-engineering',
  ],
  faq: [
    {
      question: 'What is industrial HVAC & MEP software?',
      answer:
        'It is software that monitors and maintains the utilities an industrial site depends on (process cooling, compressed air, cleanroom HVAC, steam and power distribution) and manages the work around them, from condition-based maintenance to shutdown planning.',
    },
    {
      question: 'How is this different from your commercial HVAC & MEP software?',
      answer:
        'Commercial HVAC & MEP focuses on building services contracts: projects, AMC and PPM for offices, malls and hospitals. Industrial HVAC & MEP focuses on production-critical utilities, energy per asset, environmental records and shutdowns in plants and process facilities.',
    },
    {
      question: 'Can it work with our existing BMS, SCADA and maintenance system?',
      answer:
        'Yes. We connect to the systems you already run and add the missing monitoring, analytics or workflow layer. Equipment without a data connection can be brought online with retrofit sensors and gateways.',
    },
    {
      question: 'Do you support cleanrooms, data centres and cold storage?',
      answer:
        'Yes. Environmental monitoring, deviation workflows and condition-based maintenance apply to cleanrooms, data halls and cold rooms; we configure the readings, limits and records to your site and your quality requirements.',
    },
  ],
  cta: {
    heading: 'Keep your plant utilities running and efficient',
    text: 'Share your asset list or one plant room and we will show you how monitoring, maintenance and energy work together for it.',
  },
  inquiry: { topic: 'Industrial HVAC & MEP Software', industry: 'Industrial HVAC & MEP' },
}
