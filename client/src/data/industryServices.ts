// How each of the five service categories (the homepage slider: Deep Tech, R&D, AI & Intelligence,
// Hardware & IoT, Software & Digital) applies to each industry page. Rendered by
// components/IndustryServiceMap.tsx. `builds` are examples of systems we can build, never past
// projects or results. Market claims (regions, named integrations, currencies) stay in markets.ts.

import type { PagePath } from './links'

export type CategoryCode = 'DT' | 'RD' | 'AI' | 'HW' | 'SW'
export const CATEGORY_ORDER: CategoryCode[] = ['DT', 'RD', 'AI', 'HW', 'SW']

export type IndustryCategoryUse = {
  /** One line on the blueprint node. */
  tagline: string
  title: string
  text: string
  builds: string[]
  services: PagePath[]
}

export type IndustryServiceMap = {
  /** Lower-case industry name used in headings, e.g. "manufacturing". */
  industry: string
  intro: string
  /** How the categories connect, in one sentence. */
  flow: string
  uses: Record<CategoryCode, IndustryCategoryUse>
}

const RD_ALL: PagePath[] = [
  '/research-development/applied-research-feasibility-studies',
  '/research-development/rd-prototyping-proof-of-concept',
  '/research-development/research-to-production-engineering',
  '/research-development/rd-partnership-embedded-research-teams',
]
const HW_ALL: PagePath[] = ['/solutions/iot-product-development', '/solutions/product-engineering']

export type IndustryKey = 'manufacturing' | 'logistics' | 'tourism' | 'fieldService' | 'commercialMep' | 'industrialMep' | 'construction' | 'smb'

export const INDUSTRY_SERVICES: Record<IndustryKey, IndustryServiceMap> = {
  manufacturing: {
    industry: 'manufacturing',
    intro:
      'From a sensor on a machine to a decision on the shop floor, each of our five service categories covers one part of a smarter factory.',
    flow: 'Sensors capture machine data, edge models and twins interpret it, AI turns it into schedules and decisions, software puts it in front of people, and R&D de-risks anything new.',
    uses: {
      DT: {
        tagline: 'Vision, twins and robotics on the line',
        title: 'Deep tech for the shop floor',
        text: 'For problems off-the-shelf tools cannot solve: models that inspect, simulate and control production.',
        builds: [
          'Camera-based visual inspection that flags surface and assembly defects',
          'A digital twin of a line to test changeovers and bottlenecks before changing the real one',
          'Vibration and acoustic models running on edge devices next to the machine',
          'Perception and motion-planning software for pick-and-place cells and mobile robots',
        ],
        services: [
          '/deep-tech/computer-vision-visual-intelligence',
          '/deep-tech/digital-twins-simulation-engineering',
          '/deep-tech/iot-edge-ai-intelligent-sensor-systems',
          '/deep-tech/intelligent-robotics-autonomous-systems',
          '/deep-tech/scientific-ai-computational-engineering',
        ],
      },
      RD: {
        tagline: 'Prove it before the line depends on it',
        title: 'R&D before rollout',
        text: 'New sensing, AI or automation ideas are tested on your machines and data before you commit to a full rollout.',
        builds: [
          'A feasibility study: can defects be detected reliably from images of your parts?',
          'A proof of concept on one machine or cell, measured against agreed criteria',
          'Turning a successful pilot into a system that runs across lines and plants',
        ],
        services: RD_ALL,
      },
      AI: {
        tagline: 'Forecasts, schedules and decisions',
        title: 'AI for planning and operations',
        text: 'AI that uses your production, quality and maintenance data to recommend and automate decisions, with people in control.',
        builds: [
          'Downtime and scrap forecasts with the likely causes ranked',
          'Production schedule optimisation across machines, shifts and changeovers',
          'Decision rules that adjust setpoints or raise work orders within limits you set',
          'An assistant that answers operator and maintenance questions from manuals and logs',
        ],
        services: ['/solutions/ai-process-optimization', '/solutions/autonomous-decision-intelligence', '/solutions/ai-agents'],
      },
      HW: {
        tagline: 'Connect machines old and new',
        title: 'Hardware that connects the factory',
        text: 'Retrofit sensors and gateways for existing machines, and custom electronics when nothing off the shelf fits.',
        builds: [
          'Retrofit kits that read machine state, cycle counts and energy from older equipment',
          'Gateways that connect PLCs and sensors to your monitoring platform',
          'Custom sensor boards and firmware for harsh or tight locations',
        ],
        services: HW_ALL,
      },
      SW: {
        tagline: 'Dashboards and apps people use',
        title: 'Software for the plant and the office',
        text: 'The systems your operators, planners and managers use every day, connected to the data underneath.',
        builds: [
          'Live OEE dashboards with downtime reasons and shift reports',
          'Predictive maintenance work orders and asset history',
          'Mobile apps for operators, inspections and maintenance rounds',
          'Integrations with your ERP, MES and quality systems',
        ],
        services: ['/solutions/manufacturing-operations-management', '/solutions/predictive-maintenance', '/custom-software-development', '/solutions/mobile-apps'],
      },
    },
  },

  logistics: {
    industry: 'logistics and supply chain',
    intro:
      'Warehouses, fleets and networks produce more data than they use. Each of our five service categories turns part of it into faster, more reliable operations.',
    flow: 'Trackers and scanners capture where everything is, vision and edge AI read it, twins and AI plan the network, software runs the warehouse and the road, and R&D tests new automation safely.',
    uses: {
      DT: {
        tagline: 'Vision, twins and autonomy',
        title: 'Deep tech for warehouses and networks',
        text: 'Systems that see parcels, model the network and move goods on their own.',
        builds: [
          'Camera-based parcel dimensioning, label reading and damage detection',
          'A digital twin of a warehouse or network to test layouts, staffing and disruptions',
          'Navigation and fleet-coordination software for autonomous mobile robots',
          'Edge AI on vehicles and containers for temperature and condition alerts',
        ],
        services: [
          '/deep-tech/computer-vision-visual-intelligence',
          '/deep-tech/digital-twins-simulation-engineering',
          '/deep-tech/intelligent-robotics-autonomous-systems',
          '/deep-tech/iot-edge-ai-intelligent-sensor-systems',
        ],
      },
      RD: {
        tagline: 'Pilot automation on one site first',
        title: 'R&D before network-wide change',
        text: 'Automation and AI ideas are proven on one site, lane or fleet before they touch the whole network.',
        builds: [
          'A feasibility study for automating a picking or sorting step with vision or robotics',
          'A pilot on one site or lane, measured against agreed targets',
          'Engineering a proven pilot into a supported production system',
        ],
        services: RD_ALL,
      },
      AI: {
        tagline: 'Forecast demand, optimise routes',
        title: 'AI for planning and exceptions',
        text: 'Forecasts and optimisation that plan ahead, and automation that handles exceptions within your rules.',
        builds: [
          'Demand and volume forecasts by site, lane and customer',
          'Route and load optimisation that respects time windows and capacity',
          'Exception handling that reroutes or escalates delayed shipments within your rules',
          'AI agents that answer "where is my shipment?" and keep customers updated',
        ],
        services: ['/solutions/ai-process-optimization', '/solutions/autonomous-decision-intelligence', '/solutions/ai-agents', '/solutions/ai-crm-optimization'],
      },
      HW: {
        tagline: 'Track every asset and condition',
        title: 'Hardware for visibility',
        text: 'Devices that tell you where goods and assets are, and what condition they are in.',
        builds: [
          'GPS and cellular trackers for trailers, containers and returnable assets',
          'Temperature and humidity loggers for cold chain shipments',
          'BLE and RFID gateways for yard and warehouse visibility',
        ],
        services: HW_ALL,
      },
      SW: {
        tagline: 'Run the warehouse and the road',
        title: 'Software for daily operations',
        text: 'The systems your warehouse teams, drivers and customers use, built around your processes.',
        builds: [
          'Warehouse management: receiving, picking, packing and shipping',
          'Driver and proof-of-delivery apps that work offline',
          'Customer portals with live shipment status',
          'Integrations with carriers, ERPs and e-commerce platforms',
        ],
        services: ['/solutions/warehouse-management', '/solutions/mobile-apps', '/custom-software-development'],
      },
    },
  },

  tourism: {
    industry: 'tourism and hospitality',
    intro:
      'Tour operators, DMCs and hotels run on bookings, suppliers and guest experience. Each of our five service categories improves a different part of that.',
    flow: 'Software runs bookings and operations, AI prices, plans and answers guests, deep tech understands language, images and properties, hardware connects rooms and vehicles, and R&D tests new guest experiences first.',
    uses: {
      DT: {
        tagline: 'Multilingual AI and property twins',
        title: 'Deep tech for guest experience and properties',
        text: 'AI that understands guests in their own language, and models of the properties you run.',
        builds: [
          'A multilingual AI concierge that understands text, voice and photos from guests',
          'A digital twin of a resort or hotel to plan energy use, maintenance and occupancy',
          'Computer vision for occupancy counts, queue lengths and facility monitoring',
        ],
        services: [
          '/deep-tech/advanced-nlp-multimodal-ai',
          '/deep-tech/digital-twins-simulation-engineering',
          '/deep-tech/computer-vision-visual-intelligence',
        ],
      },
      RD: {
        tagline: 'Test new guest experiences first',
        title: 'R&D for new travel products',
        text: 'New AI and guest-facing ideas are tested with real users and real inventory before launch.',
        builds: [
          'A feasibility study for AI trip planning or dynamic packaging on your inventory',
          'A prototype of a guest-facing AI feature tested with real users',
          'Turning a successful prototype into a reliable product',
        ],
        services: RD_ALL,
      },
      AI: {
        tagline: 'Pricing, planning and conversations',
        title: 'AI for revenue and service',
        text: 'AI that helps you price, plan resources and answer guests quickly, around the clock.',
        builds: [
          'Demand forecasts and pricing recommendations for tours and rooms',
          'Itinerary and resource planning for guides, vehicles and boats',
          'AI agents that answer enquiries, qualify leads and draft quotes',
          'CRM automation for follow-ups, repeat guests and reviews',
        ],
        services: ['/solutions/ai-process-optimization', '/solutions/ai-agents', '/solutions/ai-crm-optimization', '/solutions/autonomous-decision-intelligence'],
      },
      HW: {
        tagline: 'Connected rooms, vehicles and boats',
        title: 'Hardware for properties and transport',
        text: 'Devices that report what is happening in rooms, vehicles and utilities.',
        builds: [
          'Room sensors for occupancy, energy use and door status',
          'GPS trackers for transfer vehicles and boats with live arrival times',
          'Energy and water metering across a property',
        ],
        services: HW_ALL,
      },
      SW: {
        tagline: 'Bookings, quotes and operations',
        title: 'Software that runs the business',
        text: 'The platforms your team, agents and guests use to quote, book and manage trips.',
        builds: [
          'Travel agency software for quotes, itineraries and bookings',
          'B2B agent portals with rates and availability',
          'Mobile apps for guests and staff',
          'Integrations with channel managers, property systems and payments',
        ],
        services: ['/solutions/travel-agency-software', '/custom-software-development', '/solutions/mobile-apps'],
      },
    },
  },

  fieldService: {
    industry: 'field service',
    intro:
      'HVAC, plumbing and electrical contractors win on fast response and first-time fixes. Each of our five service categories supports part of the job, from the first call to the paid invoice.',
    flow: 'Software schedules and bills the job, AI answers calls and plans the day, connected equipment reports problems early, deep tech reads photos and voice notes, and R&D proves new ideas before your techs rely on them.',
    uses: {
      DT: {
        tagline: 'Photos and voice notes that write the report',
        title: 'Deep tech for technicians',
        text: 'Models that understand what a technician sees and says, so paperwork takes less time.',
        builds: [
          'Vision models that read equipment nameplates and spot visible faults in technician photos',
          'A voice assistant that turns a technician’s notes into a job report and quote',
          'Edge AI on connected units that detects failing compressors or pumps early',
        ],
        services: [
          '/deep-tech/computer-vision-visual-intelligence',
          '/deep-tech/advanced-nlp-multimodal-ai',
          '/deep-tech/iot-edge-ai-intelligent-sensor-systems',
        ],
      },
      RD: {
        tagline: 'Pilot new tools with one crew',
        title: 'R&D before company-wide rollout',
        text: 'New tools are proven with one crew and real jobs before every technician depends on them.',
        builds: [
          'A feasibility study for predicting equipment failures from your service history',
          'A pilot of a new technician tool with one crew',
          'Hardening a successful pilot for daily use in the field',
        ],
        services: RD_ALL,
      },
      AI: {
        tagline: 'Calls answered, days planned',
        title: 'AI for the office and dispatch',
        text: 'AI that captures every enquiry, plans the day and follows up, so the office keeps up with the field.',
        builds: [
          'AI agents that answer calls and web chats, book jobs and qualify leads',
          'Dispatch recommendations that match skills, location and urgency',
          'CRM follow-ups for quotes, maintenance renewals and reviews',
          'Seasonal demand forecasts so you can staff ahead',
        ],
        services: ['/solutions/ai-agents', '/solutions/ai-crm-optimization', '/solutions/ai-process-optimization', '/solutions/autonomous-decision-intelligence'],
      },
      HW: {
        tagline: 'Equipment that calls for service',
        title: 'Connected equipment',
        text: 'Devices on customer equipment that turn breakdowns into planned visits.',
        builds: [
          'Sensors on customer equipment that alert you before a breakdown',
          'Gateways for remote monitoring under maintenance agreements',
          'Custom devices for specialist tests or measurements',
        ],
        services: HW_ALL,
      },
      SW: {
        tagline: 'Schedule, dispatch, quote and invoice',
        title: 'Software that runs every job',
        text: 'One system for the office and the field, from booking to payment.',
        builds: [
          'Field service software with a dispatch board and service agreements',
          'A mobile technician app with checklists, photos and signatures',
          'A customer portal for bookings, quotes and payments',
          'Sync with your accounting software',
        ],
        services: ['/solutions/hvac-mep-service-software', '/solutions/mobile-apps', '/custom-software-development'],
      },
    },
  },

  commercialMep: {
    industry: 'commercial HVAC and MEP',
    intro:
      'Commercial MEP contractors and FM providers manage complex buildings, long contracts and large teams. Each of our five service categories covers part of that work.',
    flow: 'Software runs projects, AMC and PPM, hardware and BMS links bring in live plant data, digital twins and simulation model the building, AI plans maintenance and flags risks, and R&D tests new approaches on one site first.',
    uses: {
      DT: {
        tagline: 'Building twins and simulation',
        title: 'Deep tech for buildings',
        text: 'Models of the building and its systems that let you test changes before making them.',
        builds: [
          'Digital twins of buildings that combine BIM, BMS and maintenance data',
          'Thermal, airflow and energy simulation to compare design or retrofit options',
          'Computer vision to track site progress and installation quality from photos',
        ],
        services: [
          '/deep-tech/digital-twins-simulation-engineering',
          '/deep-tech/scientific-ai-computational-engineering',
          '/deep-tech/computer-vision-visual-intelligence',
        ],
      },
      RD: {
        tagline: 'Prove it on one building first',
        title: 'R&D across a portfolio',
        text: 'New monitoring and AI approaches are proven on one building before they reach the whole portfolio.',
        builds: [
          'A feasibility study for fault detection on chillers, AHUs or pumps from BMS data',
          'A proof of concept on one building, measured against agreed criteria',
          'Engineering a proven model into your FM platform',
        ],
        services: RD_ALL,
      },
      AI: {
        tagline: 'Maintenance that plans itself',
        title: 'AI for maintenance and contracts',
        text: 'AI that plans maintenance, spots faults and keeps contracts on track.',
        builds: [
          'PPM schedule optimisation across sites, contracts and technicians',
          'Fault and energy anomaly detection with likely causes',
          'Decision rules that raise work orders automatically within contract limits',
          'AI agents that log helpdesk requests and update tenants',
        ],
        services: ['/solutions/ai-process-optimization', '/solutions/autonomous-decision-intelligence', '/solutions/ai-agents'],
      },
      HW: {
        tagline: 'Live data from plant rooms',
        title: 'Hardware for building systems',
        text: 'Sensors and gateways that bring plant-room data online, with or without a BMS.',
        builds: [
          'Sensor and gateway kits for chillers, AHUs, pumps and electrical boards',
          'Integration with existing BMS and metering',
          'Custom monitoring devices for sites without a BMS',
        ],
        services: HW_ALL,
      },
      SW: {
        tagline: 'Projects, AMC and PPM in one system',
        title: 'Software for contractors and FM',
        text: 'One platform for projects, assets, contracts and the teams on site.',
        builds: [
          'Service software for jobs, assets and PPM schedules',
          'Project tracking for installation, variations and handover',
          'Mobile apps for technicians and site supervisors',
          'Client portals for contract reporting',
        ],
        services: ['/solutions/hvac-mep-maintenance-management', '/solutions/hvac-mep-service-software', '/custom-software-development', '/solutions/mobile-apps'],
      },
    },
  },

  industrialMep: {
    industry: 'industrial HVAC and MEP',
    intro:
      'In an industrial site, HVAC and utilities keep production, products and people within specification. Each of our five service categories covers part of keeping them running and efficient.',
    flow: 'Sensors and gateways bring plant data online, edge models and twins interpret it, AI plans maintenance and energy, software runs the work and the records, and R&D proves new approaches on one plant room first.',
    uses: {
      DT: {
        tagline: 'Plant twins, simulation and edge AI',
        title: 'Deep tech for critical plant',
        text: 'Models of your utilities that detect problems early and let you test changes safely.',
        builds: [
          'A digital twin of a chilled water or compressed air system to test sequencing and setpoints',
          'Vibration and acoustic models on edge devices next to pumps, fans and compressors',
          'Thermal and airflow simulation for cleanrooms, data halls and cold rooms',
          'Computer vision for gauge reading and thermal-image inspection rounds',
        ],
        services: [
          '/deep-tech/digital-twins-simulation-engineering',
          '/deep-tech/iot-edge-ai-intelligent-sensor-systems',
          '/deep-tech/scientific-ai-computational-engineering',
          '/deep-tech/computer-vision-visual-intelligence',
        ],
      },
      RD: {
        tagline: 'Prove it on one plant room first',
        title: 'R&D before site-wide rollout',
        text: 'New monitoring and AI approaches are proven on one system before the whole site depends on them.',
        builds: [
          'A feasibility study for fault prediction on your chillers or compressors from existing data',
          'A proof of concept on one plant room, measured against agreed criteria',
          'Engineering a proven model into your maintenance and control systems',
        ],
        services: RD_ALL,
      },
      AI: {
        tagline: 'Energy, maintenance and decisions',
        title: 'AI for utilities and maintenance',
        text: 'AI that finds energy waste, predicts failures and acts within limits your engineers set.',
        builds: [
          'Energy optimisation that recommends setpoints and equipment sequencing',
          'Failure prediction with likely causes for critical utilities',
          'Decision rules that raise work orders or switch to standby equipment within your limits',
          'An assistant that answers engineers from manuals, drawings and maintenance history',
        ],
        services: ['/solutions/ai-process-optimization', '/solutions/autonomous-decision-intelligence', '/solutions/ai-agents'],
      },
      HW: {
        tagline: 'Bring every asset online',
        title: 'Hardware for plant monitoring',
        text: 'Sensors and gateways for equipment that has no data connection today.',
        builds: [
          'Retrofit vibration, temperature, current and flow sensors for utilities',
          'Gateways that read BMS, SCADA and PLC data',
          'Environmental sensor networks for cleanrooms and cold rooms',
        ],
        services: HW_ALL,
      },
      SW: {
        tagline: 'Work orders, records and shutdowns',
        title: 'Software for plant engineering',
        text: 'The systems engineers and technicians use every day, connected to live plant data.',
        builds: [
          'Condition-based maintenance and asset history',
          'Environmental records with deviation workflows',
          'Shutdown and permit-to-work planning',
          'Mobile apps for inspection rounds and job cards',
        ],
        services: ['/solutions/hvac-mep-maintenance-management', '/solutions/predictive-maintenance', '/custom-software-development', '/solutions/mobile-apps'],
      },
    },
  },

  construction: {
    industry: 'construction',
    intro:
      'Construction margins leak between the site and the office. Each of our five service categories closes part of that gap, from site data capture to cost forecasting.',
    flow: 'Software runs budgets, changes and site records, mobile apps and sensors capture what happens on site, vision and digital models compare it with the plan, AI forecasts cost and risk, and R&D tests new site technology on one project first.',
    uses: {
      DT: {
        tagline: 'Progress from photos, models of the build',
        title: 'Deep tech for construction sites',
        text: 'Technology that compares what is built with what was planned, and spots risks in images.',
        builds: [
          'Progress tracking that compares site photos with the plan or model',
          'Safety detection in site images: missing PPE, exclusion zones and hazards',
          'A digital model of a project to test sequencing and logistics before work starts',
          'An assistant that answers questions from specifications, drawings and contracts',
        ],
        services: [
          '/deep-tech/computer-vision-visual-intelligence',
          '/deep-tech/digital-twins-simulation-engineering',
          '/deep-tech/advanced-nlp-multimodal-ai',
        ],
      },
      RD: {
        tagline: 'Pilot new site tech on one project',
        title: 'R&D before company-wide change',
        text: 'New site technology is proven on one project before every team relies on it.',
        builds: [
          'A feasibility study for photo-based progress or safety detection on your sites',
          'A pilot on one project, measured against agreed criteria',
          'Engineering a proven pilot into your project systems',
        ],
        services: RD_ALL,
      },
      AI: {
        tagline: 'Cost, schedule and risk forecasts',
        title: 'AI for project control',
        text: 'AI that spots overruns and delays early and keeps paperwork moving.',
        builds: [
          'Cost-at-completion and schedule forecasts from project trends',
          'Early warnings for jobs drifting over budget or behind programme',
          'Automated chasing of RFIs, approvals and subcontractor documents',
          'AI agents that answer client and subcontractor questions',
        ],
        services: ['/solutions/ai-process-optimization', '/solutions/autonomous-decision-intelligence', '/solutions/ai-agents', '/solutions/ai-crm-optimization'],
      },
      HW: {
        tagline: 'Sensors on site and equipment',
        title: 'Hardware for the site',
        text: 'Devices that report what is happening on site without someone writing it down.',
        builds: [
          'Trackers for plant, tools and equipment',
          'Sensors for concrete curing, temperature, noise and dust',
          'Site gateways that connect sensors where there is no network',
        ],
        services: HW_ALL,
      },
      SW: {
        tagline: 'Budgets, changes, diaries and handover',
        title: 'Software that runs every project',
        text: 'One system for the site and the office, from budget to handover.',
        builds: [
          'Job costing, variations and payment claims',
          'Mobile site diary, snags and inspections that work offline',
          'Subcontractor portal for scopes, progress and claims',
          'Client portal for progress and handover documents',
        ],
        services: ['/custom-software-development', '/solutions/mobile-apps'],
      },
    },
  },

  smb: {
    industry: 'growing businesses',
    intro:
      'Small and mid-sized businesses need software that fits how they work and grows with them. Each of our five service categories covers a different step, from the first system to AI and connected products.',
    flow: 'Software brings customers, orders and money into one system, AI answers customers and follows up, apps and devices connect your team and products, deep tech handles the unusual problems, and R&D tests a new idea before you invest in it.',
    uses: {
      DT: {
        tagline: 'For the problems generic tools cannot solve',
        title: 'Deep tech when you need it',
        text: 'Some growing businesses compete on something technically hard. That is where deep tech comes in.',
        builds: [
          'Document and image understanding that reads invoices, forms or product photos',
          'A multilingual assistant that understands text, voice and images from customers',
          'Computer vision for product checks, counting or visual search',
        ],
        services: [
          '/deep-tech/advanced-nlp-multimodal-ai',
          '/deep-tech/computer-vision-visual-intelligence',
          '/deep-tech',
        ],
      },
      RD: {
        tagline: 'Test a new idea before you invest',
        title: 'R&D for a new product or service',
        text: 'A new digital product or AI feature is tested with real users and data before you commit a full budget.',
        builds: [
          'A feasibility study for a new product idea or AI feature',
          'A prototype you can show to customers, partners or investors',
          'Turning a successful prototype into a product you can sell',
        ],
        services: RD_ALL,
      },
      AI: {
        tagline: 'Answers, follow-ups and forecasts',
        title: 'AI that saves your team time',
        text: 'AI for the repetitive work that grows with every new customer.',
        builds: [
          'AI agents that answer customer questions and book appointments',
          'Lead scoring and follow-up reminders inside your CRM',
          'Drafted quotes, replies and documents for staff to approve',
          'Sales and demand forecasts for stock and staffing',
        ],
        services: ['/solutions/ai-agents', '/solutions/ai-crm-optimization', '/solutions/ai-process-optimization'],
      },
      HW: {
        tagline: 'When your product needs a device',
        title: 'Connected products and devices',
        text: 'For businesses that want to sell a connected product or monitor their own equipment.',
        builds: [
          'A connected version of your product with an app and dashboard',
          'Sensors and trackers for vehicles, stock or equipment',
          'Custom electronics and firmware for a new product idea',
        ],
        services: HW_ALL,
      },
      SW: {
        tagline: 'One system for the whole business',
        title: 'Software built around how you work',
        text: 'The systems your team and customers use every day, connected to the tools you already have.',
        builds: [
          'A business management system for customers, orders, stock and jobs',
          'Customer portals, online ordering and booking',
          'Mobile apps for customers and staff',
          'Integrations with accounting, payment and messaging tools',
        ],
        services: ['/custom-software-development', '/solutions/mobile-apps'],
      },
    },
  },
}
