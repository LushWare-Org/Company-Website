// Service category hubs (/research-development, /ai-intelligence, /hardware-iot, /software-digital).
// Deep Tech has its own richer hub (src/data/deepTech.ts). Each hub lists the category's service pages
// (names/descriptions from links.ts), how we work, who it's for, an FAQ (served by getRouteFaq) and the
// other categories. Hero photos are the homepage slider images in public/hero6/; OG images are rendered by
// scripts/generate-category-og.mjs. Describe methods and deliverables only: no invented clients or results.

import type { PagePath } from './links'
import type { Faq } from './faq'

export type CategorySlug = 'research-development' | 'ai-intelligence' | 'hardware-iot' | 'software-digital'

export type ServiceCategory = {
  slug: CategorySlug
  path: `/${CategorySlug}`
  /** Category name as used in the Services menu and breadcrumbs. */
  name: string
  /** One line for cards and the Services menu. */
  short: string
  /** H1: plain part + highlighted part. */
  title: [string, string]
  intro: string
  image: { hero: string; og: string; alt: string }
  seo: { title: string; description: string; service: string }
  services: { heading: string; intro: string; items: { path: PagePath; points: string[] }[] }
  approach: { heading: string; steps: { title: string; text: string }[] }
  audiences: string[]
  faq: Faq[]
  cta: string
}

export const CATEGORIES: ServiceCategory[] = [
  {
    slug: 'research-development',
    path: '/research-development',
    name: 'Research & Development',
    short: 'Feasibility studies, prototypes, research-to-production and R&D partnerships.',
    title: ['Research & Development', 'Services'],
    intro:
      'Four R&D services shared by every deep tech discipline we work in, from the first feasibility question to a production system and a long-term research partnership. Each stage moves an idea up the technology readiness scale (TRL) with evidence you can check.',
    image: {
      hero: '/hero6/research-development.webp',
      og: '/og/category-research-development.jpg',
      alt: 'Researcher examining a prototype circuit board beside a lab flask and laptop, surrounded by experiment charts and data',
    },
    seo: {
      title: 'Research & Development (R&D) Services for Deep Tech | LushWare',
      description:
        'Applied research and feasibility studies, R&D prototyping and proof of concept, research-to-production engineering and embedded R&D teams for computer vision, AI, digital twins, robotics and more.',
      service: 'Research and Development Services',
    },
    services: {
      heading: 'From research question to deployed system',
      intro:
        'Start at the stage your project is in. Each service ends with something concrete (a report, a working prototype, a production system) and a clear recommendation for the next step.',
      items: [
        {
          path: '/research-development/applied-research-feasibility-studies',
          points: ['Review of published methods and prior art', 'Data audit and baseline experiments', 'Feasibility report with risks, options and a go / no-go recommendation'],
        },
        {
          path: '/research-development/rd-prototyping-proof-of-concept',
          points: ['Working prototype on your data, sensors or hardware', 'Measured against success criteria agreed up front', 'Evaluation report and plan for the next stage'],
        },
        {
          path: '/research-development/research-to-production-engineering',
          points: ['Notebooks, papers and lab code turned into tested software', 'Performance, reliability and monitoring', 'Deployment to cloud, edge devices or on-premises'],
        },
        {
          path: '/research-development/rd-partnership-embedded-research-teams',
          points: ['Researchers and engineers working on your roadmap', 'Regular research reviews and shared priorities', 'Documentation and knowledge transfer to your team'],
        },
      ],
    },
    approach: {
      heading: 'How we run research projects',
      steps: [
        { title: 'Define the question', text: 'We turn the idea into a testable question with success criteria, before any code is written.' },
        { title: 'Gather evidence', text: 'Experiments on real data and conditions show what works, what does not, and why.' },
        { title: 'Decide at each gate', text: 'Every stage ends with results and a recommendation, so you only fund the next step when it is justified.' },
        { title: 'Build for production', text: 'What survives the evidence is engineered into software your team can run and maintain.' },
      ],
    },
    audiences: [
      'Companies exploring a deep tech idea before committing a budget',
      'Product teams that need a working prototype to win internal or investor support',
      'Teams with research code that has to become a reliable product',
      'Organisations that want a long-term research partner instead of hiring a full lab',
    ],
    faq: [
      {
        question: 'Which deep tech areas do your R&D services cover?',
        answer:
          'All six of our deep tech disciplines: computer vision, digital twins and simulation, advanced NLP and multimodal AI, scientific AI and computational engineering, IoT and edge AI, and intelligent robotics and autonomous systems.',
      },
      {
        question: 'Do we have to start with a feasibility study?',
        answer:
          'No. If the approach is already known to work, you can start with a prototype; if you already have a prototype or research code, you can start with research-to-production engineering. We recommend the starting point after a first conversation.',
      },
      {
        question: 'What is TRL and why do you use it?',
        answer:
          'Technology readiness levels (TRL 1–9) describe how mature a technology is, from basic principles to a proven system in operation. Each of our R&D services covers a TRL range, so you know what the stage will deliver and what comes after it.',
      },
      {
        question: 'Who owns the results and the code?',
        answer:
          'Ownership of the results, code and documentation produced for you is agreed in the contract before work starts. Our default is that you own the deliverables made for your project.',
      },
    ],
    cta: 'Discuss an R&D project',
  },
  {
    slug: 'ai-intelligence',
    path: '/ai-intelligence',
    name: 'AI & Intelligence',
    short: 'Process optimization, decision intelligence, AI CRM and AI agents.',
    title: ['AI & Intelligence', 'Services'],
    intro:
      'AI that works inside the operations you already run: it forecasts and finds bottlenecks, recommends and takes decisions within limits you set, keeps your CRM working for you, and handles repetitive conversations and tasks. People stay in control at every step.',
    image: {
      hero: '/hero6/ai-intelligence.webp',
      og: '/og/category-ai-intelligence.jpg',
      alt: 'Business leader pointing at AI interfaces: a process optimization loop, a forecast chart, a CRM funnel and an AI agent chat',
    },
    seo: {
      title: 'AI & Intelligence Services for Business Operations | LushWare',
      description:
        'AI process optimization, autonomous decision intelligence, AI-powered CRM optimization and AI agents that work with your existing systems, with people in control.',
      service: 'Artificial Intelligence Services',
    },
    services: {
      heading: 'Four ways to put AI to work',
      intro:
        'Each service builds on the data and tools you already have. Start with one: many clients begin with insight and recommendations, then move to automated actions once the results are trusted.',
      items: [
        {
          path: '/solutions/ai-process-optimization',
          points: ['Connects to data in your existing systems', 'Forecasts, anomaly detection and what-if simulation', 'Recommendations ranked by their impact'],
        },
        {
          path: '/solutions/autonomous-decision-intelligence',
          points: ['Decision rules, limits and approvals you define', 'Automated actions with a full audit trail', 'A step-by-step path from recommendations to autonomy'],
        },
        {
          path: '/solutions/ai-crm-optimization',
          points: ['Salesforce, HubSpot, Zoho CRM or Pipedrive', 'Lead scoring, follow-ups and churn prediction', 'WhatsApp, email and payment integrations'],
        },
        {
          path: '/solutions/ai-agents',
          points: ['Customer conversations on your website and messaging channels', 'Lead qualification and handover to your team', 'Automation of repetitive back-office tasks'],
        },
      ],
    },
    approach: {
      heading: 'How we introduce AI',
      steps: [
        { title: 'Start from the decision', text: 'We begin with the decisions and tasks that cost you time or money, not with a model.' },
        { title: 'Use the data you have', text: 'We connect to your existing systems and check the data is good enough before building on it.' },
        { title: 'Keep people in control', text: 'You set the rules, limits and approvals. Every recommendation and action is explained and logged.' },
        { title: 'Measure and improve', text: 'We track the results against a baseline and keep improving the models once they are live.' },
      ],
    },
    audiences: [
      'Operations leaders who want forecasts and recommendations, not more dashboards',
      'Sales and customer teams whose CRM is full of data but short on follow-ups',
      'Businesses handling many repetitive customer conversations or admin tasks',
      'Companies ready to automate decisions step by step, with oversight',
    ],
    faq: [
      {
        question: 'Do we need to replace our current systems to use AI?',
        answer:
          'No. Our AI services connect to the systems you already use (ERP, CRM, spreadsheets, databases and messaging channels) and add intelligence on top of them.',
      },
      {
        question: 'How do you keep AI decisions safe?',
        answer:
          'You define the rules, limits and approval steps. The system explains its recommendations, logs every action and only acts on its own where you have allowed it to.',
      },
      {
        question: 'Which service should we start with?',
        answer:
          'If you want better visibility and planning, start with AI process optimization. If your CRM needs to work harder, start with AI-powered CRM optimization. If you want to automate conversations, start with AI agents. We help you choose in a first call.',
      },
      {
        question: 'How is this different from your deep tech AI services?',
        answer:
          'AI & Intelligence services apply proven AI to business operations. Our deep tech services (such as computer vision or multimodal AI) are for problems that need specialised models, research or custom engineering.',
      },
    ],
    cta: 'Discuss an AI project',
  },
  {
    slug: 'hardware-iot',
    path: '/hardware-iot',
    name: 'Hardware & IoT',
    short: 'IoT products, custom PCBs, embedded systems and firmware.',
    title: ['Hardware & IoT', 'Services'],
    intro:
      'From a sensor on a machine to a connected product you can sell: we design devices and embedded systems end to end, covering electronics, firmware, connectivity, the cloud platform and the dashboards your team uses.',
    image: {
      hero: '/hero6/hardware-iot.webp',
      og: '/og/category-hardware-iot.jpg',
      alt: 'Hardware engineer inspecting a PCB beside a soldering iron, wireless sensor nodes and a gateway, with an enclosure exploded view and cloud dashboard',
    },
    seo: {
      title: 'Hardware & IoT Engineering Services | LushWare',
      description:
        'IoT product development and product engineering: sensors, gateways, cloud platforms and dashboards, custom PCB design, embedded systems and firmware, from concept to market-ready hardware.',
      service: 'Hardware and IoT Engineering',
    },
    services: {
      heading: 'Connected devices, end to end',
      intro:
        'One team for the hardware and the software around it, so the device, the firmware and the platform are designed to work together from the start.',
      items: [
        {
          path: '/solutions/iot-product-development',
          points: ['Sensors, gateways and wireless connectivity', 'Cloud platform, alerts and dashboards', 'Remote monitoring and firmware updates'],
        },
        {
          path: '/solutions/product-engineering',
          points: ['Electronics and custom PCB design', 'Embedded systems and firmware', 'Enclosures, prototypes and preparation for manufacturing'],
        },
      ],
    },
    approach: {
      heading: 'How we build hardware',
      steps: [
        { title: 'Requirements first', text: 'Environment, power, connectivity, cost and certification targets are fixed before design starts.' },
        { title: 'Prototype early', text: 'Early boards and firmware are tested in real conditions so problems surface while they are cheap to fix.' },
        { title: 'Design the whole system', text: 'Device, firmware, connectivity and cloud platform are designed together, not stitched together later.' },
        { title: 'Ready for production', text: 'We prepare documentation and test procedures for manufacturing and keep supporting the product after launch.' },
      ],
    },
    audiences: [
      'Manufacturers and operators who want to monitor equipment remotely',
      'Companies turning a product idea into a connected device',
      'Teams that need custom electronics or firmware for an existing product',
      'Businesses that need one partner for both the hardware and the software',
    ],
    faq: [
      {
        question: 'Can you handle both the hardware and the software?',
        answer:
          'Yes. We design the electronics and firmware as well as the cloud platform, dashboards and apps that go with them, so one team is responsible for the whole system.',
      },
      {
        question: 'Can you connect our existing machines instead of building a new device?',
        answer:
          'Yes. Where possible we add sensors or gateways to existing equipment and connect them to a monitoring platform, which is usually faster and cheaper than new hardware.',
      },
      {
        question: 'Do you manufacture the devices?',
        answer:
          'We design and prototype the hardware and prepare it for manufacturing, including documentation and test procedures. Volume production is done with a manufacturing partner.',
      },
      {
        question: 'How does this relate to your edge AI and robotics services?',
        answer:
          'Hardware & IoT covers connected products and embedded systems. When devices need on-device AI, sensor fusion or autonomy, our deep tech IoT & edge AI and robotics services take over that part.',
      },
    ],
    cta: 'Discuss a hardware project',
  },
  {
    slug: 'software-digital',
    path: '/software-digital',
    name: 'Software & Digital',
    short: 'Complex software systems and iOS and Android apps.',
    title: ['Software & Digital', 'Services'],
    intro:
      'Software for businesses with complex needs: enterprise platforms, SaaS products, real-time and cloud-native systems, and the iOS and Android apps your customers and teams use every day.',
    image: {
      hero: '/hero6/software-digital.webp',
      og: '/og/category-software-digital.jpg',
      alt: 'Developer with a laptop and smartphone, surrounded by a web dashboard, mobile app screens and a cloud services architecture',
    },
    seo: {
      title: 'Software Development Services: Web, Enterprise & Mobile | LushWare',
      description:
        'Complex software systems and mobile app development: enterprise platforms, SaaS products, APIs, real-time and cloud-native systems, and native or cross-platform iOS and Android apps.',
      service: 'Software Development',
    },
    services: {
      heading: 'Systems and apps built to scale',
      intro:
        'Web platforms and mobile apps are often parts of one system. We design the back end, the web front end and the apps together so they share data, accounts and business rules.',
      items: [
        {
          path: '/custom-software-development',
          points: ['Enterprise systems, portals and internal tools', 'SaaS products and multi-tenant platforms', 'APIs, integrations, real-time and cloud-native architecture'],
        },
        {
          path: '/solutions/mobile-apps',
          points: ['Native and cross-platform iOS and Android apps', 'Offline-capable apps for field teams', 'Connected to your back-end systems and payments'],
        },
      ],
    },
    approach: {
      heading: 'How we build software',
      steps: [
        { title: 'Understand the workflow', text: 'We map how your people and customers actually work before designing screens or databases.' },
        { title: 'Architecture that fits', text: 'The architecture matches your scale, integrations and security needs, without over-engineering.' },
        { title: 'Ship in increments', text: 'Working software is delivered in short iterations, so you can test and change direction early.' },
        { title: 'Run and improve', text: 'We deploy, monitor and keep improving the system after launch, or hand it over with full documentation.' },
      ],
    },
    audiences: [
      'Businesses that have outgrown spreadsheets and off-the-shelf tools',
      'Founders and product teams building a SaaS product',
      'Companies that need a customer or field app connected to their systems',
      'Teams replacing or modernising a legacy system',
    ],
    faq: [
      {
        question: 'Do you build web and mobile apps as one project?',
        answer:
          'Yes. When a project needs both, we design the back end, web application and mobile apps together so they share data, accounts and business rules.',
      },
      {
        question: 'Can you integrate with the tools we already use?',
        answer:
          'Yes. We build APIs and integrations with accounting, CRM, ERP, payment and messaging systems, so the new software fits into how you already work.',
      },
      {
        question: 'Can you take over or modernise an existing system?',
        answer:
          'Yes. We start with a review of the current code and architecture, then recommend whether to improve it step by step or rebuild specific parts.',
      },
      {
        question: 'When should we choose your deep tech services instead?',
        answer:
          'Choose Software & Digital for business systems and apps. Choose deep tech when the core of the product depends on computer vision, simulation, advanced AI, robotics or scientific computing.',
      },
    ],
    cta: 'Start a software project',
  },
]

export const getCategory = (slug: CategorySlug) => CATEGORIES.find((c) => c.slug === slug)!

/** Category hub for a service page path (used for breadcrumbs). */
export const categoryOf = (path: string) => CATEGORIES.find((c) => c.services.items.some((s) => s.path === path))
