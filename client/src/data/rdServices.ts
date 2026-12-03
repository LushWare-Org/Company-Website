// Research & Development services: four R&D engagement services that apply to
// every Deep Tech area (src/data/deepTech.ts). Single source for the four pages
// (src/pages/rd/RDService.tsx), ROUTES, FAQ JSON-LD, the Services menu and footer.
//
// Describe methods and deliverables only — never invented publications,
// patents, labs or research results.

import type { DeepTechSlug } from './deepTech'
import type { Faq } from './faq'

export const RD_BASE = '/research-development'

export type RDSlug =
  | 'applied-research-feasibility-studies'
  | 'rd-prototyping-proof-of-concept'
  | 'research-to-production-engineering'
  | 'rd-partnership-embedded-research-teams'

export type RDPath = `/research-development/${RDSlug}`

export type RDService = {
  slug: RDSlug
  path: RDPath
  name: string
  /** One line for menus and cards. */
  short: string
  /** Position in the R&D pipeline (1–4). */
  step: number
  /** Technology Readiness Levels covered, inclusive. */
  trl: [number, number]
  /** The client's question this service answers. */
  question: string
  image: { hero: string; og: string; alt: string }
  seo: { title: string; description: string; service: string }
  hero: { headline: string; highlight: string; description: string; cta: string }
  overview: { heading: string; paragraphs: string[]; whenYouNeedIt: string[] }
  method: { heading: string; intro: string; steps: { title: string; text: string }[] }
  deliverables: { title: string; text: string }[]
  /** How the service applies to each Deep Tech area. */
  areas: Record<DeepTechSlug, string>
  audiences: string[]
  engagement: { label: string; value: string }[]
  faq: Faq[]
}

export const RD_SERVICES: RDService[] = [
  /* ── 1. Applied research & feasibility ───────────────────────────── */
  {
    slug: 'applied-research-feasibility-studies',
    path: '/research-development/applied-research-feasibility-studies',
    name: 'Applied Research & Feasibility Studies',
    short: 'Find out if it can be done, and how, before you build.',
    step: 1,
    trl: [1, 3],
    question: 'Can this be done, and how?',
    image: {
      hero: '/deep-tech/scientific-ai-computational-engineering.webp',
      og: '/og/deep-tech-scientific-ai-computational-engineering.jpg',
      alt: 'Computed airflow streamlines around an airfoil on a simulation mesh, representing early-stage technical research',
    },
    seo: {
      title: 'Applied Research & Technical Feasibility Studies | LushWare',
      description:
        'Applied research and feasibility studies for deep tech: state-of-the-art review, problem formulation and experiments on your data, with a clear go/no-go and estimate.',
      service: 'Applied Research and Technical Feasibility Studies',
    },
    hero: {
      headline: 'Answer the hard question',
      highlight: 'before you invest.',
      description:
        'Before committing budget to a deep tech project, find out whether it is technically possible with your data and constraints, which approach is most promising, and what it would take to build. We investigate, experiment and report, with evidence rather than opinion.',
      cta: 'Request a Feasibility Study',
    },
    overview: {
      heading: 'Most deep tech projects fail at the idea stage, not the build stage.',
      paragraphs: [
        'Deep tech carries technical risk that ordinary software does not. Whether a defect is visible to a camera, whether a simulation can be approximated fast enough, whether a language model can answer from your documents reliably: these are research questions, and they deserve research answers before anyone writes production code.',
        'An applied research and feasibility study frames the problem precisely, surveys what the state of the art can and cannot do, and runs focused experiments on a representative sample of your own data. The outcome is a decision you can defend: proceed with a recommended approach, change the scope, or stop early at a fraction of the cost of a failed project.',
      ],
      whenYouNeedIt: [
        'You have an idea but no evidence it will work with your data.',
        'Vendors disagree, or promise more than you can verify.',
        'You need a technical basis for a budget, grant or investment decision.',
        'An earlier attempt failed and you need to know why.',
        'Several methods are possible and you need to choose one.',
      ],
    },
    method: {
      heading: 'How a feasibility study runs',
      intro: 'A short, fixed-scope engagement with a clear question at the start and a clear answer at the end.',
      steps: [
        { title: 'Problem formulation', text: 'Translate the business or research goal into a precise technical question, with success criteria and constraints agreed up front.' },
        { title: 'State-of-the-art review', text: 'Survey relevant literature, open-source work and commercial tools to establish what is proven, what is emerging and what is unrealistic.' },
        { title: 'Data assessment', text: 'Review the quantity, quality and representativeness of available data, and identify gaps that would block a solution.' },
        { title: 'Focused experiments', text: 'Test the most promising methods on a sample of your data, measuring results against the agreed criteria.' },
        { title: 'Analysis & recommendation', text: 'Interpret results honestly, including limitations, and recommend an approach, a scope and the risks to manage.' },
        { title: 'Roadmap & estimate', text: 'Outline the path to a prototype and beyond, with the effort, data and infrastructure each stage would need.' },
      ],
    },
    deliverables: [
      { title: 'Feasibility report', text: 'Problem definition, methods considered, experimental results, limitations and a clear go/no-go recommendation.' },
      { title: 'State-of-the-art summary', text: 'What current research and tools can achieve for your problem, with references.' },
      { title: 'Experimental results', text: 'Benchmarks on your own data against the agreed success criteria, reproducible from the code provided.' },
      { title: 'Data gap analysis', text: 'What data you have, what is missing and how to collect or synthesise it.' },
      { title: 'Recommended approach', text: 'The method, architecture and tools best suited to your constraints, and why the alternatives were set aside.' },
      { title: 'Roadmap & estimate', text: 'Next stages, effort, risks and decision points, ready for budgeting or a grant application.' },
    ],
    areas: {
      'computer-vision-visual-intelligence': 'Can a camera system detect this defect reliably at line speed, and which imaging setup and model would it need?',
      'digital-twins-simulation-engineering': 'Which modelling approach can represent this process accurately enough to support the decision, using the data we already have?',
      'advanced-nlp-multimodal-ai': 'Can an AI system answer accurately from our documents, recordings and images, and what accuracy can we expect?',
      'scientific-ai-computational-engineering': 'Can a surrogate or physics-informed model replace this slow simulation within an acceptable error?',
      'iot-edge-ai-intelligent-sensor-systems': 'Which signals reveal this failure early enough to act on, and can the detection run at the edge?',
      'intelligent-robotics-autonomous-systems': 'Can this robot perform the task autonomously in our environment, and which perception and planning methods would it need?',
    },
    audiences: ['R&D directors and innovation teams', 'Founders validating a deep tech idea', 'CTOs evaluating build-or-buy decisions', 'Research groups scoping a funded project'],
    engagement: [
      { label: 'Format', value: 'Fixed-scope study with an agreed question and success criteria' },
      { label: 'Team', value: 'Research engineer lead with specialists for the relevant deep tech area' },
      { label: 'Your input', value: 'A representative data sample, a domain expert and access for questions' },
      { label: 'Outcome', value: 'A written report, experiment code and a go/no-go recommendation' },
      { label: 'IP & confidentiality', value: 'NDA on request; ownership of results agreed in writing before work starts' },
    ],
    faq: [
      {
        question: 'What is a technical feasibility study?',
        answer:
          'It is a short research engagement that tests whether a technical idea can work with your data and constraints. It combines a review of the state of the art with experiments on a sample of your data and ends with a recommendation to proceed, change scope or stop.',
      },
      {
        question: 'How much data do you need for a feasibility study?',
        answer:
          'A representative sample is usually enough: for example, a few hundred images, a set of real documents, or historical sensor or simulation data. Part of the study is assessing whether the data you have is sufficient for a full solution.',
      },
      {
        question: 'What if the study shows the idea is not feasible?',
        answer:
          'Then you have avoided an expensive failed project. The report explains why, what would need to change (data, scope, hardware or accuracy target) and whether an alternative approach could reach your goal.',
      },
      {
        question: 'Can the study support a grant or investment application?',
        answer:
          'Yes. The report documents the problem, state of the art, experimental evidence, risks and a roadmap with estimates, which is the technical basis most grant and investment reviews ask for.',
      },
    ],
  },

  /* ── 2. Prototyping & proof of concept ───────────────────────────── */
  {
    slug: 'rd-prototyping-proof-of-concept',
    path: '/research-development/rd-prototyping-proof-of-concept',
    name: 'R&D Prototyping & Proof of Concept',
    short: 'Working prototypes that prove the technique in your conditions.',
    step: 2,
    trl: [3, 5],
    question: 'Show it works in our conditions.',
    image: {
      hero: '/deep-tech/computer-vision-visual-intelligence.webp',
      og: '/og/deep-tech-computer-vision-visual-intelligence.jpg',
      alt: 'Prototype machine vision system inspecting circuit boards on a conveyor, with detections and a flagged defect',
    },
    seo: {
      title: 'R&D Prototyping & Proof of Concept Development | LushWare',
      description:
        'R&D prototyping and proof-of-concept development for deep tech: experimental systems, benchmarks against agreed metrics and a documented path to production.',
      service: 'R&D Prototyping and Proof of Concept Development',
    },
    hero: {
      headline: 'From promising idea',
      highlight: 'to working evidence.',
      description:
        'We build experimental systems that prove the core technique works in your conditions, measured against metrics agreed with you. A good proof of concept turns a technical bet into a demonstrated capability you can show to management, investors or funders.',
      cta: 'Plan a Proof of Concept',
    },
    overview: {
      heading: 'A proof of concept should prove something specific, not just look impressive.',
      paragraphs: [
        'Many proofs of concept are demos: they work on hand-picked examples and tell you little about real-world performance. An R&D prototype is different. It targets the riskiest technical assumption, is tested on data and conditions that reflect reality, and reports results against criteria agreed before the work started.',
        'We compare alternative methods where the best choice is not obvious, build the simulation or test environment the prototype needs, and iterate in short cycles so you see progress and can adjust direction. The result is a working system, a benchmark you can trust, and a documented plan for what it would take to go further.',
      ],
      whenYouNeedIt: [
        'A feasibility study or internal research says the idea is promising.',
        'You need evidence to secure budget, investment or a grant.',
        'You must choose between competing technical approaches.',
        'You want to de-risk a project before committing to a full build.',
        'A partner or customer wants to see the technology working.',
      ],
    },
    method: {
      heading: 'How we build a prototype',
      intro: 'Short iterations, measured progress and an honest benchmark at the end.',
      steps: [
        { title: 'Define success', text: 'Agree the metrics, test data and conditions the prototype must meet, and what would count as failure.' },
        { title: 'Target the riskiest assumption', text: 'Focus effort on the part of the system most likely to fail, rather than on easy features.' },
        { title: 'Build the test environment', text: 'Prepare datasets, simulators or test rigs so results reflect the real operating conditions.' },
        { title: 'Benchmark alternatives', text: 'Compare candidate models, algorithms or architectures side by side on the same data.' },
        { title: 'Iterate in short cycles', text: 'Regular demos of working software, with results tracked and direction adjusted as evidence accumulates.' },
        { title: 'Evaluate and document', text: 'A final benchmark against the agreed criteria, with limitations, and a plan for scaling up.' },
      ],
    },
    deliverables: [
      { title: 'Working prototype', text: 'An experimental system that demonstrates the core capability on representative data or in a realistic environment.' },
      { title: 'Benchmark report', text: 'Results against the agreed metrics, including comparisons between methods and known failure cases.' },
      { title: 'Technical documentation', text: 'Architecture, methods, data pipeline and how to reproduce the results.' },
      { title: 'Source code & models', text: 'Version-controlled code, trained models and experiment configurations.' },
      { title: 'Demonstration', text: 'A demo and supporting material suitable for management, investors, partners or funders.' },
      { title: 'Path to production', text: 'What a pilot and production system would need: data, infrastructure, integration, effort and risks.' },
    ],
    areas: {
      'computer-vision-visual-intelligence': 'A defect-detection or tracking prototype benchmarked on your own images or video, with detection and false-alarm rates reported.',
      'digital-twins-simulation-engineering': 'A first simulation model of your line, building or network, validated against historical data and used to test real scenarios.',
      'advanced-nlp-multimodal-ai': 'A retrieval-augmented assistant or document-processing prototype evaluated on a test set of real questions and documents.',
      'scientific-ai-computational-engineering': 'A surrogate, neural operator or PINN prototype compared with your reference solver on accuracy and speed.',
      'iot-edge-ai-intelligent-sensor-systems': 'An edge anomaly-detection prototype running on real equipment signals, with alert quality measured against maintenance records.',
      'intelligent-robotics-autonomous-systems': 'A navigation, perception or manipulation prototype proven in simulation and, where possible, on your robot platform.',
    },
    audiences: ['CTOs justifying investment in a new capability', 'Start-ups preparing for investors or grants', 'Innovation teams choosing between approaches', 'Product teams exploring a new feature'],
    engagement: [
      { label: 'Format', value: 'Time-boxed iterations with regular demos and a final benchmark' },
      { label: 'Team', value: 'Research engineers and software engineers for the relevant deep tech area' },
      { label: 'Your input', value: 'Representative data or test access, a domain expert and agreed success metrics' },
      { label: 'Outcome', value: 'A working prototype, benchmark report, code and a path to production' },
      { label: 'IP & confidentiality', value: 'NDA on request; ownership of code and models agreed in writing before work starts' },
    ],
    faq: [
      {
        question: 'What is the difference between a prototype and a proof of concept?',
        answer:
          'A proof of concept shows that the core technique works for your problem. A prototype is a working system built to do that, often with enough of the surrounding pipeline to test it in realistic conditions. In R&D projects the two usually go together.',
      },
      {
        question: 'Do we need a feasibility study first?',
        answer:
          'Not always. If the approach is reasonably well understood and you have suitable data, we can start with a prototype. If there is significant uncertainty about whether the idea can work at all, a short feasibility study first is usually the cheaper route.',
      },
      {
        question: 'Can the prototype be used in production?',
        answer:
          'Prototypes are built for evidence, not for scale, security or long-term maintenance. Parts of the code and models usually carry forward, and our Research-to-Production Engineering service takes a successful prototype to a production system.',
      },
      {
        question: 'How do you make sure the results are trustworthy?',
        answer:
          'We agree metrics and test data before development, keep test data separate from training data, report failure cases as well as successes, and make results reproducible from the code and configuration we hand over.',
      },
    ],
  },

  /* ── 3. Research-to-production ───────────────────────────────────── */
  {
    slug: 'research-to-production-engineering',
    path: '/research-development/research-to-production-engineering',
    name: 'Research-to-Production Engineering',
    short: 'Turn prototypes, papers and lab code into reliable systems.',
    step: 3,
    trl: [5, 9],
    question: 'Turn research into a system people rely on.',
    image: {
      hero: '/deep-tech/iot-edge-ai-intelligent-sensor-systems.webp',
      og: '/og/deep-tech-iot-edge-ai-intelligent-sensor-systems.jpg',
      alt: 'Industrial equipment with sensors connected to an edge AI gateway and cloud platform, representing a deployed production system',
    },
    seo: {
      title: 'Research-to-Production Engineering for AI & Deep Tech | LushWare',
      description:
        'Turn prototypes, research code, papers and lab models into validated, optimised production systems: refactoring, testing, edge optimisation, integration and MLOps.',
      service: 'Research-to-Production Engineering',
    },
    hero: {
      headline: 'Research that works in the lab,',
      highlight: 'engineered to work everywhere.',
      description:
        'We convert prototypes, research code, published methods and lab models into validated, optimised and maintainable software, integrated with real systems and monitored in operation. This is the step where most promising research stalls, and where we specialise.',
      cta: 'Take Research to Production',
    },
    overview: {
      heading: 'The gap between a working prototype and a dependable system is where research stalls.',
      paragraphs: [
        'A prototype proves that something can work. A production system has to work every time: on new data, at scale, on constrained hardware, alongside other systems, for years, and with people depending on it. Research code is rarely written for that, and conventional software teams rarely understand the research well enough to preserve it.',
        'Research-to-production engineering bridges both worlds. We start by reproducing your results, so nothing is lost in translation, then add tests, refactor and optimise, integrate with your systems, and put verification, monitoring and retraining in place so performance holds up after launch.',
      ],
      whenYouNeedIt: [
        'A prototype or pilot succeeded and now needs to run for real.',
        'Valuable models live in notebooks, scripts or one researcher\'s head.',
        'A published method needs a robust, efficient implementation.',
        'A model is too slow, too large or too costly to deploy.',
        'A research group wants to commercialise or share its work.',
      ],
    },
    method: {
      heading: 'How we take research to production',
      intro: 'Preserve the science, then add the engineering it needs to survive in the real world.',
      steps: [
        { title: 'Reproduce the results', text: 'Re-run the original experiments and turn them into automated reference tests, so every later change is checked against them.' },
        { title: 'Refactor and harden', text: 'Restructure code into maintainable modules with clear interfaces, error handling, input validation and documentation.' },
        { title: 'Optimise', text: 'Profile and speed up computation, compress models and target the deployment hardware: cloud, GPU, edge device or microcontroller.' },
        { title: 'Integrate', text: 'Connect to data sources and business or control systems through APIs and standard industrial protocols.' },
        { title: 'Verify and validate', text: 'Test against reference data, edge cases and real operating conditions; document the domain of validity.' },
        { title: 'Operate and improve', text: 'Monitoring, drift detection, retraining pipelines and support, so the system stays accurate as conditions change.' },
      ],
    },
    deliverables: [
      { title: 'Production system', text: 'Deployed, secured and integrated software, running on the infrastructure that fits your latency, cost and privacy needs.' },
      { title: 'Validated models', text: 'Models and algorithms verified against reference results and validated on real operating data.' },
      { title: 'Automated test suite', text: 'Reference, unit and integration tests that protect the science and the software on every change.' },
      { title: 'Optimised deployment', text: 'Performance tuned for the target hardware, from cloud GPUs to edge devices.' },
      { title: 'MLOps & monitoring', text: 'Versioning, monitoring, alerting, drift detection and retraining pipelines.' },
      { title: 'Documentation & handover', text: 'Architecture, operating procedures and knowledge transfer to your team, or ongoing support from ours.' },
    ],
    areas: {
      'computer-vision-visual-intelligence': 'Take an inspection or analytics model from a notebook to an optimised edge deployment integrated with PLCs, MES and dashboards.',
      'digital-twins-simulation-engineering': 'Turn a validated simulation study into an operational twin connected to live plant, building or supply chain data.',
      'advanced-nlp-multimodal-ai': 'Turn a promising assistant or extraction prototype into a secure, permission-aware service with evaluation and monitoring.',
      'scientific-ai-computational-engineering': 'Convert research code in MATLAB, Python, Fortran or C++ into a tested, documented and accelerated library or service.',
      'iot-edge-ai-intelligent-sensor-systems': 'Roll an edge AI pilot out to a fleet of devices with secure provisioning, over-the-air updates and fleet monitoring.',
      'intelligent-robotics-autonomous-systems': 'Move navigation or perception software from simulation to field deployment with hardware-in-the-loop testing and safety layers.',
    },
    audiences: ['Companies with a successful prototype or pilot', 'Research groups commercialising their work', 'Teams with models that are too slow or costly to deploy', 'Start-ups moving from demo to product'],
    engagement: [
      { label: 'Format', value: 'Project delivery in iterations, followed by optional managed operation' },
      { label: 'Team', value: 'Research engineers, software engineers and DevOps/MLOps engineers' },
      { label: 'Your input', value: 'Existing code, models, data and access to the researchers who built them' },
      { label: 'Outcome', value: 'A production system, test suite, documentation and monitoring' },
      { label: 'IP & confidentiality', value: 'Your existing IP stays yours; terms for new code agreed in writing before work starts' },
    ],
    faq: [
      {
        question: 'Can you work with code written by researchers?',
        answer:
          'Yes. Most of our starting points are research code: notebooks, scripts, MATLAB, Python, Fortran or C++. We first reproduce the original results and capture them as automated tests, then refactor and optimise without changing the science.',
      },
      {
        question: 'Will the production system give the same results as the prototype?',
        answer:
          'That is the point of reproducing results first. Reference tests check that outputs match the original within an agreed tolerance, and any intended changes, for example from optimisation, are measured and documented.',
      },
      {
        question: 'Can you deploy models on edge devices?',
        answer:
          'Yes. We optimise models through quantisation, pruning and compilation for targets such as NVIDIA Jetson modules, industrial PCs and microcontrollers, and set up secure over-the-air updates.',
      },
      {
        question: 'Do you support the system after launch?',
        answer:
          'Yes. We can operate and support the system with monitoring, retraining and improvements, or hand it over to your team with documentation and knowledge transfer.',
      },
    ],
  },

  /* ── 4. Partnership & embedded teams ─────────────────────────────── */
  {
    slug: 'rd-partnership-embedded-research-teams',
    path: '/research-development/rd-partnership-embedded-research-teams',
    name: 'R&D Partnership & Embedded Research Teams',
    short: 'A long-term research and engineering partner for your roadmap.',
    step: 4,
    trl: [1, 9],
    question: 'Be our long-term research and engineering partner.',
    image: {
      hero: '/deep-tech/deep-tech-overview.webp',
      og: '/og/deep-tech.jpg',
      alt: 'Mosaic of six deep tech visualisations: machine vision, a building digital twin, multimodal AI, airfoil simulation, edge AI sensors and robot path planning',
    },
    seo: {
      title: 'R&D Partnership & Embedded Research Teams | LushWare',
      description:
        'A long-term R&D partner for deep tech: dedicated research and engineering teams, software partner for funded research, and collaboration with university and industrial labs.',
      service: 'R&D Partnership and Embedded Research Teams',
    },
    hero: {
      headline: 'A research and engineering team',
      highlight: 'on your roadmap.',
      description:
        'For organisations with a continuing research agenda, we provide a dedicated team that works inside your R&D roadmap, as the software and computation partner on funded projects, or alongside university and industrial labs, from early research to deployed systems.',
      cta: 'Discuss a Partnership',
    },
    overview: {
      heading: 'Deep tech is rarely one project. It is a research agenda.',
      paragraphs: [
        'Building capability in computer vision, simulation, AI or robotics takes a sequence of studies, prototypes and production releases, each informed by the last. Hiring a full in-house team with research depth and software engineering discipline is slow and expensive, and project-by-project outsourcing loses knowledge between engagements.',
        'An R&D partnership gives you continuity. A dedicated team learns your domain, data and goals, works to your roadmap and priorities, and carries knowledge from one stage to the next. It can work alongside your researchers, act as the software and computation partner on grant-funded projects, or collaborate with academic labs, with intellectual property and publication terms agreed at the start.',
      ],
      whenYouNeedIt: [
        'You have a multi-year R&D roadmap in one or more deep tech areas.',
        'Your researchers need software, ML and computation capacity.',
        'You are applying for, or running, a funded research project.',
        'You are a deep tech start-up without a full in-house team yet.',
        'You want a consistent partner rather than separate vendors per project.',
      ],
    },
    method: {
      heading: 'How a partnership works',
      intro: 'Structured like an internal R&D team, with the flexibility of a partner.',
      steps: [
        { title: 'Shared roadmap', text: 'Agree research objectives, priorities and milestones, and how progress and results will be reviewed.' },
        { title: 'Team composition', text: 'Assemble the mix of research engineers, ML engineers, simulation or robotics specialists and software engineers the roadmap needs.' },
        { title: 'Ways of working', text: 'Integrate with your tools, rituals and researchers: shared backlog, regular reviews and transparent experiment tracking.' },
        { title: 'Research cycles', text: 'Run feasibility, prototyping and production work in sequence, carrying knowledge forward between stages.' },
        { title: 'Knowledge management', text: 'Document methods, results and decisions so knowledge stays with your organisation, not just the team.' },
        { title: 'Review and adapt', text: 'Regularly review outcomes against objectives and adjust the roadmap and team as research evolves.' },
      ],
    },
    deliverables: [
      { title: 'Dedicated R&D team', text: 'Research and engineering capacity aligned to your roadmap, scaled up or down as priorities change.' },
      { title: 'Continuous research output', text: 'Studies, experiments, prototypes and production releases delivered in planned cycles.' },
      { title: 'Grant & project support', text: 'Technical sections, work packages and software delivery for funded research projects.' },
      { title: 'Shared knowledge base', text: 'Documented methods, experiment records, datasets and code under your control.' },
      { title: 'Regular reporting', text: 'Progress reviews, results summaries and technical reports for stakeholders and funders.' },
      { title: 'Clear IP & publication terms', text: 'Ownership, licensing and publication rights agreed in writing at the start of the partnership.' },
    ],
    areas: {
      'computer-vision-visual-intelligence': 'An ongoing vision team that expands inspection, tracking or analysis capabilities across products, sites and new use cases.',
      'digital-twins-simulation-engineering': 'A twin and simulation team that grows fidelity over time, from a descriptive twin to predictive and prescriptive capability.',
      'advanced-nlp-multimodal-ai': 'A language and multimodal AI team that builds, evaluates and improves domain models and assistants as your knowledge grows.',
      'scientific-ai-computational-engineering': 'A computational partner for a research group: solvers, scientific ML and research software across a funded programme.',
      'iot-edge-ai-intelligent-sensor-systems': 'An edge AI team that extends monitoring from pilot assets to whole fleets and new failure modes.',
      'intelligent-robotics-autonomous-systems': 'A robotics software team that adds autonomy skills, simulation and fleet features across product generations.',
    },
    audiences: ['Industrial R&D departments', 'Deep tech start-ups', 'University and research institute labs', 'Consortia running funded research projects'],
    engagement: [
      { label: 'Format', value: 'Ongoing partnership with a shared roadmap and regular reviews' },
      { label: 'Team', value: 'Dedicated research and engineering team, sized to the roadmap' },
      { label: 'Your input', value: 'Research objectives, domain experts and access to data and infrastructure' },
      { label: 'Outcome', value: 'Continuous research, prototypes and systems, with documented knowledge' },
      { label: 'IP & publication', value: 'Ownership, licensing and publication rights agreed in writing before the partnership starts' },
    ],
    faq: [
      {
        question: 'How is an R&D partnership different from outsourcing?',
        answer:
          'Outsourcing delivers a defined project and ends. An R&D partnership is an ongoing collaboration around a research roadmap, where the same team accumulates knowledge of your domain and carries it from one stage of work to the next.',
      },
      {
        question: 'Can you partner on grant-funded research projects?',
        answer:
          'Yes. We can act as the software and computation partner on funded projects, contributing technical work packages and delivering research software to the project\'s reporting and data-management requirements.',
      },
      {
        question: 'Who owns the intellectual property?',
        answer:
          'Ownership, licensing and publication rights are agreed in writing before the partnership begins. Many partners retain full ownership of the results; other arrangements are possible for joint research.',
      },
      {
        question: 'Can the team size change over time?',
        answer:
          'Yes. The team is sized to the roadmap and can scale up or down, or change specialist mix, as research moves between areas and stages.',
      },
    ],
  },
]

export const getRDService = (slug: string) => RD_SERVICES.find((s) => s.slug === slug)
