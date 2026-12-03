// Deep Tech service category: single source for the six service pages
// (src/pages/deeptech/DeepTechService.tsx), the /deep-tech hub, the navbar
// and footer, the homepage service cards, ROUTES (src/seo/routes.ts) and the
// FAQPage JSON-LD (src/data/faq.ts).
//
// Projects listed here are work clients can commission — not delivered case
// studies. Never present them as past results.

import type { Faq } from './faq'

export const DEEP_TECH_PATH = '/deep-tech'

export type DeepTechSlug =
  | 'computer-vision-visual-intelligence'
  | 'digital-twins-simulation-engineering'
  | 'advanced-nlp-multimodal-ai'
  | 'scientific-ai-computational-engineering'
  | 'iot-edge-ai-intelligent-sensor-systems'
  | 'intelligent-robotics-autonomous-systems'

export type DeepTechPath = `/deep-tech/${DeepTechSlug}`

/** Layout of the page's signature section — each service has its own. */
export type SignatureKind = 'pipeline' | 'maturity' | 'fusion' | 'spectrum' | 'layers' | 'loop'

export type DeepTechService = {
  slug: DeepTechSlug
  path: DeepTechPath
  /** Service name, identical everywhere (nav, cards, H1, breadcrumbs). */
  name: string
  /** One line for menus and cards. */
  short: string
  /** Icon key in src/components/DeepTechIcon.tsx. */
  icon: DeepTechSlug
  /** Accent colours: `base` on light backgrounds, `bright` on dark ones, `soft` tints. */
  accent: { base: string; bright: string; soft: string }
  image: { hero: string; og: string; alt: string }
  seo: { title: string; description: string; service: string }
  hero: { headline: string; highlight: string; description: string; tags: string[]; cta: string }
  overview: {
    heading: string
    intro: string
    blocks: { title: string; text: string }[]
  }
  signature: { kind: SignatureKind; badge: string; heading: string; intro: string; steps: { title: string; text: string }[] }
  capabilities: { heading: string; intro: string; groups: { title: string; items: string[] }[] }
  projects: { heading: string; intro: string; items: { name: string; desc: string }[] }
  sectors: string[]
  faq: Faq[]
  /** Blog posts about this service (server/data/blogSeedPostsDeepTech.js). */
  articles: { slug: string; title: string; excerpt: string }[]
  /** Internal links to other services (paths in src/data/links.ts). */
  related: string[]
}

export const DEEP_TECH_SERVICES: DeepTechService[] = [
  /* ── 1. Computer vision ──────────────────────────────────────────── */
  {
    slug: 'computer-vision-visual-intelligence',
    path: '/deep-tech/computer-vision-visual-intelligence',
    name: 'Computer Vision & Visual Intelligence',
    short: 'Inspection, detection, tracking and image analysis systems.',
    icon: 'computer-vision-visual-intelligence',
    accent: { base: '#0891b2', bright: '#22d3ee', soft: '#ecfeff' },
    image: {
      hero: '/deep-tech/computer-vision-visual-intelligence.webp',
      og: '/og/deep-tech-computer-vision-visual-intelligence.jpg',
      alt: 'Machine vision camera inspecting circuit boards on a conveyor, with detection boxes and one board flagged as defective',
    },
    seo: {
      title: 'Computer Vision Development Services | LushWare',
      description:
        'Custom computer vision systems for industry and research: automated visual inspection, defect detection, object tracking, video analytics, OCR, medical and satellite image analysis.',
      service: 'Computer Vision Development',
    },
    hero: {
      headline: 'Systems that see, measure',
      highlight: 'and decide.',
      description:
        'We engineer computer vision systems that turn images and video into measurements, classifications and alerts, from defect detection on a production line to video analytics across hundreds of cameras. Models are trained on your data, validated against your acceptance criteria and deployed on edge devices, servers or the cloud.',
      tags: ['Object Detection', 'Segmentation', 'Vision Transformers', 'Edge Deployment'],
      cta: 'Discuss a Vision Project',
    },
    overview: {
      heading: 'Visual data is the largest data source most organisations never analyse.',
      intro:
        'Cameras are cheap and everywhere: on production lines, in warehouses, on drones, in clinics and in satellites. What is scarce is software that reliably converts those pixels into decisions. Computer vision is the engineering discipline that does exactly that.',
      blocks: [
        {
          title: 'What it is',
          text: 'Computer vision uses deep learning models such as convolutional neural networks and vision transformers to classify images, detect and localise objects, segment regions pixel by pixel, track movement over time and reconstruct 3D geometry. Combined with classical image processing and sound optics, it becomes a measurement instrument rather than a demo.',
        },
        {
          title: 'The problems it solves',
          text: 'Manual inspection that misses defects late in a shift. Sampling-based quality control that lets bad batches through. CCTV footage nobody watches. Documents typed in by hand. Remote assets that need a technician on site just to look at them. Each of these is a visual task that software can perform consistently, around the clock.',
        },
        {
          title: 'Why organisations invest in it',
          text: 'Vision systems inspect 100% of output instead of a sample, produce an auditable record of every decision, and free skilled people for the judgement calls. For R&D teams, they turn image-heavy experiments into structured, quantitative data that can be analysed at scale.',
        },
        {
          title: 'Where it applies',
          text: 'Manufacturing quality control, logistics and inventory, construction and infrastructure inspection, agriculture, healthcare imaging research, security and identity verification, document processing and earth observation.',
        },
        {
          title: 'How LushWare approaches it',
          text: 'We start from the decision the system must make and the acceptable error rate, not from a model architecture. Then we design the imaging setup, build and label a representative dataset, train and benchmark candidate models, and deploy the one that meets your criteria on the hardware that fits your latency, cost and privacy constraints, with monitoring for drift after go-live.',
        },
      ],
    },
    signature: {
      kind: 'pipeline',
      badge: 'Engineering Pipeline',
      heading: 'From pixels to production decisions',
      intro: 'A computer vision system is a pipeline, and it is only as strong as its weakest stage. We engineer every stage, not just the model.',
      steps: [
        { title: 'Imaging design', text: 'Camera, lens, lighting and triggering chosen so that the feature you care about is actually visible.' },
        { title: 'Data & labelling', text: 'Representative datasets, annotation guidelines, label QA and synthetic augmentation for rare defects.' },
        { title: 'Model development', text: 'CNNs, vision transformers or classical methods, benchmarked on held-out data that reflects real conditions.' },
        { title: 'Validation', text: 'Precision, recall and false-reject rates measured against your acceptance criteria before anything goes live.' },
        { title: 'Deployment', text: 'Optimised inference on edge devices, GPUs or cloud, integrated with PLCs, MES, ERP or your application.' },
        { title: 'Monitoring', text: 'Drift detection, human review of uncertain cases and retraining loops as products and conditions change.' },
      ],
    },
    capabilities: {
      heading: 'Technical capabilities',
      intro: 'The methods and tools we apply to visual intelligence problems.',
      groups: [
        {
          title: 'Model architectures',
          items: ['Convolutional neural networks (ResNet, EfficientNet)', 'Vision transformers (ViT, Swin, DINOv2 backbones)', 'Deep learning model development and transfer learning', 'Self-supervised and few-shot learning for scarce labels'],
        },
        {
          title: 'Core vision tasks',
          items: ['Image classification', 'Object detection (YOLO family, DETR, Faster R-CNN)', 'Image segmentation: semantic, instance and panoptic', 'Object tracking and re-identification across cameras'],
        },
        {
          title: 'Specialised analysis',
          items: ['Visual anomaly detection with few or no defect examples', 'OCR and document image understanding', 'Video understanding and action recognition', 'Pose and keypoint estimation'],
        },
        {
          title: '3D and geometry',
          items: ['3D vision: stereo, depth and structured light', 'Photogrammetry and 3D reconstruction', 'Point cloud processing', 'Camera calibration and metrology'],
        },
        {
          title: 'Deployment',
          items: ['ONNX, TensorRT and OpenVINO optimisation', 'NVIDIA Jetson and industrial PC edge inference', 'Streaming pipelines with GStreamer and DeepStream', 'Integration with PLCs, MES, ERP and web dashboards'],
        },
        {
          title: 'Data engineering',
          items: ['Annotation workflows and label quality control', 'Synthetic data and augmentation', 'Dataset versioning and experiment tracking', 'Model monitoring and drift detection'],
        },
      ],
    },
    projects: {
      heading: 'Potential projects you can commission',
      intro: 'Concrete systems we can design and build with you. Each starts with a feasibility study on your own images.',
      items: [
        { name: 'Automated Industrial Quality Inspection', desc: 'Inline camera stations that inspect every unit for surface, assembly and dimensional faults and reject or flag them in real time.' },
        { name: 'Defect Detection & Classification Systems', desc: 'Models that locate defects and classify them by type and severity, so root causes can be traced back to a machine or batch.' },
        { name: 'Object Detection & Tracking Platforms', desc: 'Detect, count and follow people, vehicles, parts or animals across frames and cameras, with zone and dwell-time analytics.' },
        { name: 'Visual Inventory Recognition Systems', desc: 'Recognise SKUs, pallets and shelf gaps from fixed cameras, handheld devices or drones to keep stock records accurate.' },
        { name: 'Industrial Safety Monitoring', desc: 'Detect missing PPE, people in exclusion zones and unsafe proximity to moving equipment, with alerts and event logs.' },
        { name: 'Medical Image Analysis Systems', desc: 'Research and decision-support tools for segmenting and measuring structures in X-ray, CT, MRI, ultrasound or microscopy images.' },
        { name: 'Image Segmentation & Scene Understanding', desc: 'Pixel-level understanding of complex scenes for measurement, robotics, agriculture and mapping applications.' },
        { name: 'Video Analytics Platforms', desc: 'Scalable pipelines that index, search and summarise video from many streams, turning footage into structured events.' },
        { name: 'Deepfake Detection Systems', desc: 'Classifiers and forensic checks that flag manipulated or synthetic images and video in verification workflows.' },
        { name: 'Facial Recognition & Identity Verification', desc: 'Face matching with liveness detection for consented onboarding and access control, designed around privacy regulation.' },
        { name: '3D Computer Vision & Reconstruction', desc: 'Build 3D models of parts, rooms or sites from images, depth sensors or scans for measurement and digital twins.' },
        { name: 'Automated Document Image Processing', desc: 'Read scanned forms, invoices, drawings and certificates with OCR and layout analysis, and extract the fields you need.' },
        { name: 'Remote Visual Inspection Systems', desc: 'Analyse drone, crawler or fixed-camera imagery of assets to find corrosion, cracks and damage without sending a crew.' },
        { name: 'Satellite Image Analysis', desc: 'Detect land-use change, map assets and monitor crops, construction or environmental conditions from earth observation data.' },
      ],
    },
    sectors: ['Manufacturing', 'Electronics', 'Logistics & warehousing', 'Construction & infrastructure', 'Healthcare research', 'Agriculture', 'Security & identity', 'Earth observation'],
    faq: [
      {
        question: 'How many images do we need to train a computer vision model?',
        answer:
          'It depends on the task and how much the images vary. Classification and detection with transfer learning can start from a few hundred labelled examples per class; rare defects can be handled with anomaly detection trained mostly on good parts, plus synthetic data. A feasibility study on your own images tells you before any large labelling effort.',
      },
      {
        question: 'Can the model run on site without sending images to the cloud?',
        answer:
          'Yes. We optimise models for edge hardware such as NVIDIA Jetson modules or industrial PCs, so images can be processed and discarded locally. That reduces latency and bandwidth and keeps sensitive images inside your network.',
      },
      {
        question: 'How do you measure whether a vision system is good enough?',
        answer:
          'We agree acceptance criteria up front, typically detection rate, false-reject rate and throughput, and measure them on a held-out test set that reflects real production conditions. The system goes live only when it meets them.',
      },
      {
        question: 'Do you supply cameras and lighting?',
        answer:
          'We specify the imaging setup and work with your preferred hardware suppliers or integrators. Our focus is the vision software, models and integration, which we build to match the hardware you choose.',
      },
      {
        question: 'What happens when our products or conditions change?',
        answer:
          'We build monitoring that flags drift, routes uncertain images for human review and feeds them into a retraining loop, so the system keeps up with new products, materials and lighting.',
      },
    ],
    articles: [
      { slug: 'computer-vision-industrial-quality-inspection', title: 'How Computer Vision Is Transforming Industrial Quality Inspection', excerpt: 'Where automated visual inspection beats manual checks, how the system is built, and what to measure before trusting it.' },
      { slug: 'object-detection-vs-image-segmentation', title: 'Object Detection vs Image Segmentation: Choosing the Right Approach', excerpt: 'Boxes or masks? A practical comparison of accuracy, labelling cost and speed for real projects.' },
    ],
    related: ['/deep-tech/iot-edge-ai-intelligent-sensor-systems', '/deep-tech/intelligent-robotics-autonomous-systems', '/industries/manufacturing', '/solutions/product-engineering'],
  },

  /* ── 2. Digital twins ────────────────────────────────────────────── */
  {
    slug: 'digital-twins-simulation-engineering',
    path: '/deep-tech/digital-twins-simulation-engineering',
    name: 'Digital Twins & Simulation Engineering',
    short: 'Virtual replicas and simulations of assets, plants and processes.',
    icon: 'digital-twins-simulation-engineering',
    accent: { base: '#059669', bright: '#34d399', soft: '#ecfdf5' },
    image: {
      hero: '/deep-tech/digital-twins-simulation-engineering.webp',
      og: '/og/deep-tech-digital-twins-simulation-engineering.jpg',
      alt: 'Isometric digital twin of a multi-storey building with thermal heatmaps on each floor, sensor points, rooftop HVAC units and airflow simulation lines',
    },
    seo: {
      title: 'Digital Twin & Simulation Engineering Services | LushWare',
      description:
        'Digital twin development and simulation engineering: industrial, building and HVAC twins, discrete-event and agent-based simulation, what-if analysis and simulation-driven optimization.',
      service: 'Digital Twin Development',
    },
    hero: {
      headline: 'Test the decision',
      highlight: 'before you make it.',
      description:
        'We build digital twins and simulation models of plants, buildings, equipment and supply chains: computational replicas, fed by real data, that show how a system behaves today and how it would behave under a different schedule, layout, load or failure.',
      tags: ['Discrete-Event Simulation', 'Physics-Based Models', 'Real-Time Data', '3D Visualization'],
      cta: 'Plan a Digital Twin',
    },
    overview: {
      heading: 'A digital twin is a model you can interrogate, connected to the system it represents.',
      intro:
        'Every operations team carries a mental model of how their plant, building or network behaves. A digital twin makes that model explicit, computational and testable, then keeps it honest by feeding it live data from the real system.',
      blocks: [
        {
          title: 'What it is',
          text: 'A digital twin combines a model of an asset or process (physics-based, discrete-event, agent-based, data-driven or a hybrid) with a data connection to its physical counterpart. Simulation is the engine; the live connection, state synchronisation and decision interface are what make it a twin.',
        },
        {
          title: 'The problems it solves',
          text: 'Capital decisions made on spreadsheets. Bottlenecks that move every time one is fixed. Energy bills nobody can explain. Maintenance done on calendars instead of condition. Layout changes that are only tested by building them. Twins let you try these changes virtually first.',
        },
        {
          title: 'Why organisations need it',
          text: 'Experimenting on a live plant, building or supply chain is slow, expensive and risky. A validated model lets you compare dozens of scenarios in an afternoon, quantify the trade-offs, and walk into an investment or operational decision with evidence.',
        },
        {
          title: 'Where it applies',
          text: 'Factories and production lines, commercial buildings and campuses, HVAC and energy systems, warehouses and logistics networks, utilities and infrastructure, and any complex process where the cost of getting it wrong is high.',
        },
        {
          title: 'How LushWare approaches it',
          text: 'We scope the twin around the decisions it must support, choose the simplest modelling method that answers them, and validate the model against historical data before connecting it live. Fidelity grows in stages: a descriptive twin first, then predictive and prescriptive layers once the foundation is trusted.',
        },
      ],
    },
    signature: {
      kind: 'maturity',
      badge: 'Twin Maturity',
      heading: 'Five levels of digital twin capability',
      intro: 'Not every organisation needs a fully autonomous twin on day one. We build up the levels in order, so each one pays for itself.',
      steps: [
        { title: 'Descriptive', text: 'A live, unified view of the asset or process: state, layout and sensor data in one model.' },
        { title: 'Diagnostic', text: 'Explains why performance changed by correlating events, conditions and outcomes.' },
        { title: 'Predictive', text: 'Simulates forward to forecast failures, bottlenecks, energy use or throughput.' },
        { title: 'Prescriptive', text: 'Searches scenarios and recommends the schedule, setpoint or configuration that performs best.' },
        { title: 'Autonomous', text: 'Closes the loop within agreed limits, adjusting the real system with people supervising.' },
      ],
    },
    capabilities: {
      heading: 'Technical capabilities',
      intro: 'Modelling methods, data integration and visualisation for twins that are trusted, not just impressive.',
      groups: [
        { title: 'Simulation methods', items: ['Discrete-event simulation', 'System dynamics', 'Agent-based modeling', 'Monte Carlo and stochastic simulation'] },
        { title: 'Physical modelling', items: ['Physics-based modeling of thermal, fluid and mechanical systems', 'Mathematical simulation with ODE/DAE models', 'Reduced-order and surrogate models for real-time use', 'Co-simulation via FMI/FMU'] },
        { title: 'Data integration', items: ['Real-time data integration from SCADA, BMS, MES and IoT platforms', 'OPC UA, MQTT, BACnet and Modbus connectivity', 'State estimation and model calibration', 'Time-series storage and event streams'] },
        { title: 'Intelligence', items: ['Predictive modeling with machine learning', 'Simulation-driven optimization', 'What-if and sensitivity analysis', 'Anomaly detection against expected behaviour'] },
        { title: 'Architecture', items: ['Digital twin architectures and asset information models', 'Scalable cloud or on-premise deployment', 'APIs for downstream applications', 'Versioned scenarios and audit trails'] },
        { title: 'Visualisation', items: ['3D visualization with WebGL and Three.js', 'BIM and CAD model import', 'Interactive dashboards for operators and managers', 'Scenario comparison views'] },
      ],
    },
    projects: {
      heading: 'Potential projects you can commission',
      intro: 'Twins and simulation platforms we can build, scoped to the decisions you need to make.',
      items: [
        { name: 'Industrial Digital Twin Platforms', desc: 'A plant-wide twin that unifies equipment state, production data and process models in one interactive environment.' },
        { name: 'Building & Facility Digital Twins', desc: 'Twins of offices, hospitals, campuses or data centres combining BIM geometry with BMS and occupancy data.' },
        { name: 'HVAC System Digital Twins', desc: 'Thermal and airflow models of chillers, AHUs and zones to tune setpoints, sequence plant and diagnose comfort issues.' },
        { name: 'Manufacturing Process Simulation', desc: 'Model process steps, cycle times and variability to evaluate new products, recipes or process changes before trials.' },
        { name: 'Production Line Simulation', desc: 'Discrete-event models of lines and cells to find bottlenecks, size buffers and test staffing or layout changes.' },
        { name: 'Predictive Maintenance Simulation Systems', desc: 'Simulate degradation and failure modes to compare maintenance strategies and spare-part policies on cost and uptime.' },
        { name: 'Equipment Performance Simulation', desc: 'Physics-based models of pumps, compressors, motors or heat exchangers to predict performance under new conditions.' },
        { name: 'Energy Consumption Simulation', desc: 'Model energy flows across a site to quantify savings from controls, scheduling, retrofits or on-site generation.' },
        { name: 'Discrete-Event Simulation Platforms', desc: 'Reusable simulation platforms your analysts can configure for new scenarios without rewriting models.' },
        { name: 'What-If Scenario Analysis Engines', desc: 'Run and compare many scenarios in parallel, with clear KPIs and sensitivity analysis for decision makers.' },
        { name: 'Real-Time Operational Digital Twins', desc: 'Twins continuously synchronised with live data that forecast the next shift, day or week as conditions change.' },
        { name: 'Simulation-Driven Optimization Systems', desc: 'Couple simulation with optimisation algorithms to search for the best schedules, setpoints or configurations.' },
        { name: 'Supply Chain Simulation', desc: 'Network models of suppliers, plants, warehouses and transport to stress-test inventory policies and disruptions.' },
        { name: 'Infrastructure Simulation Platforms', desc: 'Models of utilities, transport or water networks to plan capacity, assess resilience and prioritise investment.' },
      ],
    },
    sectors: ['Manufacturing', 'Commercial buildings & FM', 'HVAC & MEP', 'Energy & utilities', 'Logistics & supply chain', 'Infrastructure', 'Process industries', 'Data centres'],
    faq: [
      {
        question: 'What is the difference between a digital twin and a simulation?',
        answer:
          'A simulation is a model you run to explore behaviour, often offline. A digital twin uses simulation too, but stays connected to its physical counterpart through live data, keeps its state synchronised and is used continuously to monitor, predict and support decisions.',
      },
      {
        question: 'Do we need lots of sensors before we can start?',
        answer:
          'No. Many twins start from data you already have in SCADA, BMS, MES, ERP or maintenance systems, plus design documents. We identify the few extra measurements that would most improve the model, if any.',
      },
      {
        question: 'How accurate will the twin be?',
        answer:
          'We agree the accuracy required for each decision and calibrate the model against historical data until it reproduces known behaviour within that tolerance. Accuracy is reported, not assumed, and re-checked as the real system changes.',
      },
      {
        question: 'Can you use our existing BIM or CAD models?',
        answer:
          'Yes. BIM, IFC and CAD geometry can be imported for 3D visualisation and spatial context, and linked to equipment data and simulation results.',
      },
      {
        question: 'Does a digital twin need 3D graphics?',
        answer:
          'Not always. 3D is valuable for buildings, layouts and training, but many of the most useful twins are dashboards and scenario tools backed by solid models. We recommend 3D only where it helps the decision.',
      },
    ],
    articles: [
      { slug: 'digital-twins-simulate-optimize-operations', title: 'Digital Twins: How Businesses Can Simulate and Optimize Real-World Operations', excerpt: 'What a useful digital twin contains, how it is built step by step, and where it pays back first.' },
      { slug: 'digital-twin-vs-simulation', title: 'Digital Twin vs Simulation: Understanding the Difference', excerpt: 'Two related ideas that are often confused, and how to decide which one your project actually needs.' },
    ],
    related: ['/deep-tech/scientific-ai-computational-engineering', '/deep-tech/iot-edge-ai-intelligent-sensor-systems', '/solutions/ai-process-optimization', '/industries/commercial-hvac-mep'],
  },

  /* ── 3. Advanced NLP & multimodal AI ─────────────────────────────── */
  {
    slug: 'advanced-nlp-multimodal-ai',
    path: '/deep-tech/advanced-nlp-multimodal-ai',
    name: 'Advanced NLP & Multimodal AI',
    short: 'Language, speech, image and video understanding in one system.',
    icon: 'advanced-nlp-multimodal-ai',
    accent: { base: '#7c3aed', bright: '#a78bfa', soft: '#f5f3ff' },
    image: {
      hero: '/deep-tech/advanced-nlp-multimodal-ai.webp',
      og: '/og/deep-tech-advanced-nlp-multimodal-ai.jpg',
      alt: 'Text tokens, an audio waveform, image patches and video frames flowing through transformer layers into a shared embedding space',
    },
    seo: {
      title: 'Advanced NLP & Multimodal AI Development | LushWare',
      description:
        'Custom NLP and multimodal AI: domain-specific language models, advanced RAG, intelligent document processing, speech recognition, video understanding and semantic search for enterprises and research teams.',
      service: 'Natural Language Processing and Multimodal AI Development',
    },
    hero: {
      headline: 'AI that reads, listens',
      highlight: 'and understands.',
      description:
        'We build language and multimodal AI systems that work across text, speech, images, video and structured data, grounded in your own knowledge, evaluated against your own tasks and deployed where your data is allowed to live.',
      tags: ['LLMs & Fine-Tuning', 'Advanced RAG', 'Speech AI', 'Multimodal Embeddings'],
      cta: 'Scope an AI System',
    },
    overview: {
      heading: 'Most enterprise knowledge is unstructured, and most of it is not text.',
      intro:
        'Contracts, manuals, call recordings, inspection photos, meeting videos, scientific papers: the information organisations depend on comes in many forms. Advanced NLP and multimodal AI make all of it searchable, analysable and usable by people and software agents.',
      blocks: [
        {
          title: 'What it is',
          text: 'Natural language processing covers the understanding and generation of language. Multimodal AI extends that to speech, images, video and tables, mapping different kinds of data into shared representations so a system can, for example, answer a question using a manual page, a diagram and a recorded procedure together.',
        },
        {
          title: 'The problems it solves',
          text: 'Experts spend hours finding the right document. Call recordings and videos are never reviewed. Data is re-keyed from PDFs into systems. Generic chatbots answer confidently but wrongly. Research teams cannot keep up with the literature. Each is a language or multimodal understanding problem.',
        },
        {
          title: 'Why organisations need it',
          text: 'Off-the-shelf assistants do not know your terminology, documents or rules, and cannot be trusted with sensitive data by default. Purpose-built systems retrieve from approved sources, cite them, respect access permissions and are measured on the tasks that matter to you.',
        },
        {
          title: 'Where it applies',
          text: 'Legal, finance and insurance document workflows, engineering and maintenance knowledge, customer service and call analytics, healthcare and life-sciences research, media archives, compliance monitoring and internal knowledge management.',
        },
        {
          title: 'How LushWare approaches it',
          text: 'We build an evaluation set from real questions and documents first, so every design choice — retrieval strategy, model, prompt or fine-tune — is measured, not guessed. Systems are grounded in your sources, log their reasoning and citations, and can run with hosted or self-hosted models depending on your data requirements.',
        },
      ],
    },
    signature: {
      kind: 'fusion',
      badge: 'Multimodal Architecture',
      heading: 'Five modalities, one shared understanding',
      intro: 'Each modality has its own encoder. The value comes from aligning them, so meaning found in one can be retrieved and reasoned about through another.',
      steps: [
        { title: 'Text & documents', text: 'Language models, layout-aware parsing of PDFs, tables and forms.' },
        { title: 'Speech & audio', text: 'Speech-to-text, speaker diarisation, sound-event and tone analysis.' },
        { title: 'Images & diagrams', text: 'Vision encoders for photos, drawings, charts and scanned pages.' },
        { title: 'Video', text: 'Frame sampling, temporal models and transcript alignment for long recordings.' },
        { title: 'Structured data', text: 'Tables, databases and APIs queried through tools, not guessed by the model.' },
      ],
    },
    capabilities: {
      heading: 'Technical capabilities',
      intro: 'Methods we use to build language and multimodal systems that are accurate, auditable and maintainable.',
      groups: [
        { title: 'Language models', items: ['Natural language processing pipelines', 'Large language models, hosted and open-weight', 'Transformer architectures and tokenisation', 'Model fine-tuning: LoRA, QLoRA and instruction tuning'] },
        { title: 'Retrieval & search', items: ['Retrieval-augmented generation (RAG)', 'Hybrid semantic and keyword search', 'Rerankers and query rewriting', 'Knowledge graphs and structured retrieval'] },
        { title: 'Speech & audio', items: ['Speech-to-text with domain vocabularies', 'Text-to-speech and voice interfaces', 'Speaker diarisation', 'Audio event detection'] },
        { title: 'Multimodal', items: ['Multimodal embeddings (CLIP-style)', 'Vision-language models for images and diagrams', 'Video understanding and summarisation', 'Document layout analysis'] },
        { title: 'Extraction & reasoning', items: ['Information extraction to schemas', 'Classification and entity linking', 'Agentic AI integration with tools and APIs', 'Guardrails and structured outputs'] },
        { title: 'Quality & operations', items: ['Model evaluation with task-specific test sets', 'Hallucination and citation checks', 'Latency and cost optimisation', 'Self-hosted deployment for sensitive data'] },
      ],
    },
    projects: {
      heading: 'Potential projects you can commission',
      intro: 'Language and multimodal systems we can design, build and evaluate for your organisation.',
      items: [
        { name: 'Domain-Specific Language Models', desc: 'Models adapted to your terminology and tasks through fine-tuning, retrieval or both, evaluated against general-purpose baselines.' },
        { name: 'Multimodal AI Applications', desc: 'Applications that reason across documents, images, audio and video, such as answering questions about a manual and its diagrams.' },
        { name: 'Intelligent Document Processing', desc: 'Classify, split and extract data from invoices, claims, contracts and forms, with confidence scores and human review.' },
        { name: 'Speech Recognition & Voice Intelligence', desc: 'Accurate transcription with domain vocabulary, speaker separation and voice interfaces for field and contact-centre use.' },
        { name: 'Audio Intelligence Systems', desc: 'Analyse call recordings or acoustic signals for topics, compliance phrases, sentiment or machine sounds.' },
        { name: 'Video Understanding Platforms', desc: 'Index long videos by scene, speech and on-screen content so teams can search and summarise recordings.' },
        { name: 'Enterprise Knowledge Assistants', desc: 'Assistants that answer staff questions from approved internal sources, cite them and respect document permissions.' },
        { name: 'Advanced RAG Systems', desc: 'Retrieval pipelines with hybrid search, reranking, query planning and evaluation, built for accuracy rather than demos.' },
        { name: 'Automated Document Understanding', desc: 'Understand long, complex documents: compare versions, find obligations, check clauses against policy.' },
        { name: 'Semantic Search Engines', desc: 'Search by meaning across text, images and media, with filters, relevance tuning and analytics.' },
        { name: 'AI-Powered Information Extraction', desc: 'Turn unstructured reports, papers and emails into structured, validated records in your databases.' },
        { name: 'Multimodal Conversational AI', desc: 'Assistants that accept photos, voice and documents in a conversation and respond with grounded answers.' },
        { name: 'Language Model Fine-Tuning Systems', desc: 'Pipelines to curate data, fine-tune, evaluate and version models so improvements are repeatable.' },
        { name: 'Research Knowledge Discovery Platforms', desc: 'Help research teams search, cluster and extract findings from large bodies of scientific literature and lab records.' },
      ],
    },
    sectors: ['Legal & compliance', 'Finance & insurance', 'Engineering & maintenance', 'Healthcare & life sciences', 'Customer service', 'Media & publishing', 'Research institutions', 'Public sector'],
    faq: [
      {
        question: 'Should we fine-tune a model or use retrieval-augmented generation?',
        answer:
          'Use RAG when answers must come from documents that change or must be cited. Fine-tune when you need a consistent style, format or specialised behaviour the base model does not have. Many production systems combine both. We decide by testing on your evaluation set.',
      },
      {
        question: 'Can the system run without sending our data to a third-party API?',
        answer:
          'Yes. We can deploy open-weight models on your own cloud account or on-premise hardware, so documents and prompts never leave your environment. We help you weigh the accuracy, cost and operational trade-offs.',
      },
      {
        question: 'How do you stop the AI from making things up?',
        answer:
          'We ground answers in retrieved sources, require citations, constrain outputs to schemas where possible, and measure hallucination rates on a test set. When the system is unsure it says so or hands over to a person.',
      },
      {
        question: 'How is this different from your AI Agents & Chatbots service?',
        answer:
          'AI Agents & Chatbots focuses on business automation for customer conversations and routine tasks. Advanced NLP & Multimodal AI is for harder problems: domain-specific models, complex documents, speech and video, research knowledge and rigorous evaluation.',
      },
      {
        question: 'Which languages do you support?',
        answer:
          'Modern models support many languages, but quality varies. We test the languages you need, including mixed-language content, and choose models and speech engines accordingly.',
      },
    ],
    articles: [
      { slug: 'multimodal-ai-enterprise-applications', title: 'Beyond Text: How Multimodal AI Is Changing Enterprise Applications', excerpt: 'What multimodal models can do with documents, images, audio and video, and how to design applications around them.' },
      { slug: 'domain-specific-ai-retrieval-augmented-generation', title: 'Building Domain-Specific AI Systems with Retrieval-Augmented Generation', excerpt: 'A practical architecture for RAG that holds up in production: ingestion, retrieval, generation and evaluation.' },
    ],
    related: ['/deep-tech/computer-vision-visual-intelligence', '/deep-tech/scientific-ai-computational-engineering', '/solutions/ai-agents', '/solutions/autonomous-decision-intelligence'],
  },

  /* ── 4. Scientific AI ────────────────────────────────────────────── */
  {
    slug: 'scientific-ai-computational-engineering',
    path: '/deep-tech/scientific-ai-computational-engineering',
    name: 'Scientific AI & Computational Engineering',
    short: 'Scientific ML, numerical simulation and optimisation software.',
    icon: 'scientific-ai-computational-engineering',
    accent: { base: '#d97706', bright: '#fbbf24', soft: '#fffbeb' },
    image: {
      hero: '/deep-tech/scientific-ai-computational-engineering.webp',
      og: '/og/deep-tech-scientific-ai-computational-engineering.jpg',
      alt: 'Computed potential-flow streamlines around an airfoil on a curvilinear O-grid mesh, with a pressure-coefficient plot and a neural network diagram',
    },
    seo: {
      title: 'Scientific AI & Computational Engineering | LushWare',
      description:
        'Scientific machine learning and computational engineering: physics-informed neural networks, surrogate models, numerical simulation engines, CFD applications and optimization software for R&D teams.',
      service: 'Scientific Machine Learning and Computational Engineering',
    },
    hero: {
      headline: 'Where physics, mathematics',
      highlight: 'and AI meet.',
      description:
        'We implement scientific machine learning, numerical methods and optimisation as production-quality software: solvers, surrogate models, physics-informed networks and research tools that engineering and science teams can trust, reproduce and extend.',
      tags: ['Physics-Informed ML', 'Numerical Methods', 'Surrogate Models', 'Optimization'],
      cta: 'Talk to an Engineer',
    },
    overview: {
      heading: 'Research ideas deserve software as rigorous as the science behind them.',
      intro:
        'Many engineering and research groups have the physics and the mathematics but not the time or software engineering capacity to turn them into fast, tested, reusable tools. Scientific AI and computational engineering close that gap.',
      blocks: [
        {
          title: 'What it is',
          text: 'Computational engineering solves physical and mathematical models numerically: differential equations, optimisation problems, stochastic systems. Scientific machine learning combines those models with data, for example neural networks constrained by governing equations, or fast surrogates trained on expensive simulations.',
        },
        {
          title: 'The problems it solves',
          text: 'Simulations that take hours when engineers need answers in seconds. Design spaces too large to explore by hand. Models that live in one researcher\'s scripts. Sparse or noisy experimental data. Algorithms from papers that nobody has implemented robustly.',
        },
        {
          title: 'Why organisations need it',
          text: 'Faster, validated computational tools shorten design cycles, reduce physical prototypes and experiments, and let teams explore more options with the same budget. For research groups, they make results reproducible and transferable.',
        },
        {
          title: 'Where it applies',
          text: 'Aerospace and automotive engineering, energy and thermal systems, chemical and process engineering, materials science, civil and structural engineering, geoscience, biomedical modelling and quantitative research.',
        },
        {
          title: 'How LushWare approaches it',
          text: 'We work alongside your domain experts. They own the physics; we bring numerical methods, machine learning and software engineering. Every model is verified against analytical solutions or reference data, documented, version-controlled and tested, so results can be reproduced and extended.',
        },
      ],
    },
    signature: {
      kind: 'spectrum',
      badge: 'Method Spectrum',
      heading: 'From first principles to data-driven, and everything between',
      intro: 'The right method depends on how much you know about the physics and how much data you have. We choose deliberately along the spectrum.',
      steps: [
        { title: 'Numerical solvers', text: 'Finite difference, finite volume and finite element methods when the governing equations are known and accuracy is paramount.' },
        { title: 'Reduced-order models', text: 'Projection-based and modal methods that keep the physics but run orders of magnitude faster.' },
        { title: 'Physics-informed ML', text: 'Neural networks trained on data and equation residuals together, for sparse data and inverse problems.' },
        { title: 'Surrogate models', text: 'Gaussian processes and neural networks trained on simulation runs for real-time prediction and design search.' },
        { title: 'Data-driven models', text: 'Pure machine learning when physics is unknown or too complex, with uncertainty estimates attached.' },
      ],
    },
    capabilities: {
      heading: 'Technical capabilities',
      intro: 'Mathematics, numerical methods and machine learning, engineered as maintainable software.',
      groups: [
        { title: 'Scientific machine learning', items: ['Physics-informed neural networks (PINNs)', 'Neural operators (DeepONet, Fourier neural operators)', 'Surrogate modeling with Gaussian processes and neural networks', 'Uncertainty quantification'] },
        { title: 'Numerical methods', items: ['Differential equation solvers (ODE, PDE, DAE)', 'Finite difference, finite volume and finite element methods', 'Computational fluid dynamics workflows (OpenFOAM, custom solvers)', 'Stiff systems and adaptive time stepping'] },
        { title: 'Optimization', items: ['Mathematical optimization: LP, MILP and nonlinear', 'Gradient-based and adjoint methods', 'Bayesian and evolutionary optimisation', 'Multi-objective design optimisation'] },
        { title: 'Computational mathematics', items: ['Computational modeling and model calibration', 'Inverse problems and parameter estimation', 'Linear algebra and sparse solvers', 'Stochastic and Monte Carlo methods'] },
        { title: 'Performance', items: ['High-performance computing with MPI and multi-threading', 'GPU acceleration with CUDA, JAX and PyTorch', 'Profiling and numerical stability analysis', 'Cloud and cluster batch pipelines'] },
        { title: 'Research engineering', items: ['Algorithm development from papers to production', 'Research implementation in Python, C++ and Julia', 'Scientific data processing pipelines', 'Reproducible, tested, documented codebases'] },
      ],
    },
    projects: {
      heading: 'Potential projects you can commission',
      intro: 'Computational tools we can build with your engineers and scientists.',
      items: [
        { name: 'Physics-Informed Neural Networks', desc: 'PINN models that respect governing equations, for sparse-data prediction, parameter identification and inverse problems.' },
        { name: 'Scientific Machine Learning Systems', desc: 'End-to-end SciML pipelines combining simulation data, experiments and physical constraints.' },
        { name: 'Computational Fluid Dynamics Applications', desc: 'Automated CFD workflows, custom solvers, post-processing tools and web front-ends for non-specialists.' },
        { name: 'Mathematical Modeling Software', desc: 'Turn models from papers, spreadsheets or scripts into robust, documented and tested software.' },
        { name: 'Numerical Simulation Engines', desc: 'Purpose-built solvers for your equations, optimised for accuracy, stability and speed.' },
        { name: 'AI-Assisted Engineering Design', desc: 'Tools that suggest and evaluate design variants using surrogates and optimisation, with engineers in control.' },
        { name: 'Surrogate Modeling Systems', desc: 'Fast approximations of expensive simulations for real-time prediction, design exploration and digital twins.' },
        { name: 'Scientific Data Analysis Platforms', desc: 'Pipelines and interfaces to ingest, clean, analyse and visualise experimental and simulation data.' },
        { name: 'Computational Optimization Engines', desc: 'Solvers for scheduling, allocation, design and control problems with complex constraints.' },
        { name: 'Engineering Parameter Optimization', desc: 'Calibrate model parameters and tune designs against test data and performance targets.' },
        { name: 'Research Algorithm Implementation', desc: 'Faithful, efficient implementations of published algorithms, verified against the original results.' },
        { name: 'Scientific Experiment Automation', desc: 'Software that plans experiments, controls instruments, captures data and closes the loop with models.' },
        { name: 'Numerical Optimization Software', desc: 'Reusable optimisation libraries and services tailored to your problem class and constraints.' },
        { name: 'Research Prototype Development', desc: 'Working prototypes that prove a concept to funders, partners or internal stakeholders.' },
        { name: 'Mathematical Modeling & Simulation Platforms', desc: 'Configurable platforms where your team can build, run and compare models without rewriting code.' },
      ],
    },
    sectors: ['Aerospace & automotive', 'Energy & thermal systems', 'Chemical & process engineering', 'Materials science', 'Civil & structural engineering', 'Geoscience', 'Biomedical research', 'Universities & research institutes'],
    faq: [
      {
        question: 'When is a physics-informed neural network better than a conventional solver?',
        answer:
          'PINNs are most useful when data is sparse, when you need to infer unknown parameters (inverse problems), or when you need a differentiable model of the solution. For well-posed forward problems with known equations, conventional solvers are usually faster and more accurate, and we will say so.',
      },
      {
        question: 'Can you work from our existing research code?',
        answer:
          'Yes. We often start from MATLAB, Python, Fortran or C++ code written by researchers, add tests that reproduce known results, then refactor, optimise and document it without changing the science.',
      },
      {
        question: 'How do you validate scientific software?',
        answer:
          'We verify against analytical solutions, manufactured solutions, published benchmarks or your experimental data, run convergence studies and keep these checks as automated tests so every change is re-validated.',
      },
      {
        question: 'Do you work with universities and research grants?',
        answer:
          'Yes. We can support research groups as a software engineering partner on funded projects, working to your publication and data-management requirements.',
      },
      {
        question: 'Who owns the models and code?',
        answer:
          'Ownership and licensing are agreed in writing before work starts. Research partners commonly retain full ownership of models, code and results.',
      },
    ],
    articles: [
      { slug: 'physics-informed-neural-networks', title: 'Physics-Informed Neural Networks: Combining Scientific Knowledge with AI', excerpt: 'How PINNs work, where they shine, where they struggle, and how to use them responsibly in engineering.' },
      { slug: 'scientific-machine-learning-computational-engineering', title: 'How Scientific Machine Learning Is Transforming Computational Engineering', excerpt: 'Surrogates, neural operators and hybrid models: what scientific ML changes for simulation-heavy engineering work.' },
    ],
    related: ['/deep-tech/digital-twins-simulation-engineering', '/deep-tech/advanced-nlp-multimodal-ai', '/solutions/ai-process-optimization', '/solutions/product-engineering'],
  },

  /* ── 5. IoT & edge AI ────────────────────────────────────────────── */
  {
    slug: 'iot-edge-ai-intelligent-sensor-systems',
    path: '/deep-tech/iot-edge-ai-intelligent-sensor-systems',
    name: 'IoT, Edge AI & Intelligent Sensor Systems',
    short: 'Edge intelligence, sensor fusion and real-time monitoring.',
    icon: 'iot-edge-ai-intelligent-sensor-systems',
    accent: { base: '#65a30d', bright: '#a3e635', soft: '#f7fee7' },
    image: {
      hero: '/deep-tech/iot-edge-ai-intelligent-sensor-systems.webp',
      og: '/og/deep-tech-iot-edge-ai-intelligent-sensor-systems.jpg',
      alt: 'Industrial motor, pump, tank and compressor fitted with glowing sensors linked to an edge AI gateway that uplinks to a cloud network, with an anomaly flagged on a time-series chart',
    },
    seo: {
      title: 'Edge AI, Industrial IoT & Sensor Systems | LushWare',
      description:
        'Edge AI and industrial IoT engineering: intelligent sensor networks, embedded machine learning, sensor fusion, real-time equipment monitoring, anomaly detection and edge-cloud architectures.',
      service: 'Edge AI and Industrial IoT Development',
    },
    hero: {
      headline: 'Intelligence at the edge,',
      highlight: 'insight in the cloud.',
      description:
        'We engineer connected systems where sensors, embedded computing and machine learning work together: detecting anomalies on the device in milliseconds, fusing signals from many sensors, and sending only what matters to cloud platforms for fleet-wide analytics.',
      tags: ['Edge AI', 'Sensor Fusion', 'Time-Series Analytics', 'MQTT & OPC UA'],
      cta: 'Design Your Edge System',
    },
    overview: {
      heading: 'Connected sensors are easy. Turning their signals into reliable decisions is the hard part.',
      intro:
        'Industrial sites, buildings and infrastructure generate continuous streams of vibration, temperature, current, pressure, acoustic and image data. Edge AI and intelligent sensor systems process that data where it is produced, so problems are caught early without drowning networks and people in raw readings.',
      blocks: [
        {
          title: 'What it is',
          text: 'An intelligent sensor system combines sensing hardware, embedded or edge computing, machine learning models and cloud platforms in one architecture. Edge AI means inference runs on gateways, industrial PCs or microcontrollers next to the equipment, rather than in a distant data centre.',
        },
        {
          title: 'The problems it solves',
          text: 'Failures that are only noticed when a machine stops. Dashboards full of data nobody acts on. Cloud bills and bandwidth costs from streaming everything. Sites with poor connectivity. Latency too high for safety or control decisions. Alerts so noisy that operators ignore them.',
        },
        {
          title: 'Why organisations need it',
          text: 'Processing at the edge cuts latency to milliseconds, keeps working when the network drops, reduces data transfer and keeps sensitive data on site. Combined with cloud analytics, it gives both fast local reaction and fleet-wide learning.',
        },
        {
          title: 'Where it applies',
          text: 'Rotating equipment and production machinery, HVAC and building systems, energy and utility assets, cold chain and logistics, environmental monitoring, agriculture, smart infrastructure and remote or mobile assets.',
        },
        {
          title: 'How LushWare approaches it',
          text: 'We start from the failure modes or events you need to detect, then select sensors, sampling rates and edge hardware to capture them, design the data pipeline, and train models on real signals. Systems are built to be updated over the air, monitored and secured for years of operation.',
        },
      ],
    },
    signature: {
      kind: 'layers',
      badge: 'Reference Architecture',
      heading: 'Six layers from sensor to decision',
      intro: 'Reliable intelligent sensing is an architecture, not a gadget. We design every layer and the contracts between them.',
      steps: [
        { title: 'Sensing', text: 'Vibration, thermal, electrical, acoustic, environmental and vision sensors chosen for the physics you need to observe.' },
        { title: 'Embedded & device', text: 'Firmware, signal conditioning and TinyML models on microcontrollers for always-on, low-power detection.' },
        { title: 'Edge computing', text: 'Gateways and industrial PCs that fuse signals, run heavier models and buffer data when links drop.' },
        { title: 'Connectivity', text: 'MQTT, OPC UA, Modbus, LoRaWAN, cellular and Wi-Fi, secured end to end.' },
        { title: 'Cloud platform', text: 'Time-series storage, fleet analytics, model training and device management.' },
        { title: 'Applications', text: 'Dashboards, alerts, work orders and APIs that put insights in front of the right people.' },
      ],
    },
    capabilities: {
      heading: 'Technical capabilities',
      intro: 'Edge intelligence, data engineering and machine learning for connected physical systems.',
      groups: [
        { title: 'Architecture', items: ['IoT architecture for industrial and building systems', 'Cloud-edge integration and data contracts', 'Device provisioning, fleet and OTA management', 'Security: certificates, encryption and zero-trust networking'] },
        { title: 'Edge computing', items: ['Edge computing on gateways and industrial PCs', 'Edge AI deployment with ONNX Runtime, TensorRT and TFLite', 'Containerised edge workloads', 'Store-and-forward for unreliable links'] },
        { title: 'Embedded intelligence', items: ['Embedded machine learning (TinyML) on microcontrollers', 'Digital signal processing and feature extraction', 'Low-power sensing strategies', 'Firmware integration with ML models'] },
        { title: 'Data processing', items: ['Real-time data processing and stream analytics', 'Time-series analytics and storage', 'Sensor fusion and Kalman filtering', 'Data quality checks and calibration'] },
        { title: 'Protocols', items: ['MQTT and IoT protocols (MQTT, CoAP, AMQP)', 'OPC UA, Modbus and BACnet', 'LoRaWAN, NB-IoT, LTE-M and BLE', 'Integration with SCADA, BMS, CMMS and ERP'] },
        { title: 'Analytics', items: ['Intelligent monitoring and alert design', 'Anomaly detection, supervised and unsupervised', 'Remaining-useful-life estimation', 'Fleet-wide benchmarking and root-cause analysis'] },
      ],
    },
    projects: {
      heading: 'Potential projects you can commission',
      intro: 'Connected, intelligent systems we can architect and build, from proof of concept to fleet rollout.',
      items: [
        { name: 'Industrial IoT Platforms', desc: 'Secure platforms that collect, store and analyse data from machines and sensors across one site or many.' },
        { name: 'Edge AI Monitoring Systems', desc: 'Gateways running ML models that detect abnormal behaviour locally and raise alerts in milliseconds.' },
        { name: 'Intelligent Sensor Networks', desc: 'Wired and wireless sensor networks designed for coverage, power budget and data quality.' },
        { name: 'Real-Time Equipment Monitoring', desc: 'Live condition, utilisation and performance of equipment with thresholds, trends and notifications.' },
        { name: 'Predictive Maintenance Sensor Systems', desc: 'Vibration, current and thermal sensing with models that forecast failures and trigger work orders.' },
        { name: 'Smart Building Monitoring Platforms', desc: 'Monitor energy, comfort, air quality and plant performance across buildings, integrated with your BMS.' },
        { name: 'Industrial Anomaly Detection', desc: 'Unsupervised models that learn normal behaviour per asset and flag deviations without labelled failures.' },
        { name: 'Sensor Data Fusion Systems', desc: 'Combine readings from multiple sensor types to estimate states no single sensor can measure reliably.' },
        { name: 'Embedded AI Applications', desc: 'Models running directly on microcontrollers for keyword spotting, gesture, sound or vibration classification.' },
        { name: 'Remote Asset Monitoring', desc: 'Track the condition and location of pumps, generators, tanks or vehicles at remote and mobile sites.' },
        { name: 'Environmental Monitoring Systems', desc: 'Air, water, noise and weather monitoring networks with calibration, validation and reporting.' },
        { name: 'Edge-Cloud AI Architectures', desc: 'Split workloads between edge and cloud for latency, cost and privacy, with model updates pushed to the fleet.' },
        { name: 'Smart Infrastructure Monitoring', desc: 'Structural, traffic and utility monitoring for bridges, tunnels, pipelines and networks.' },
        { name: 'Connected Device Intelligence Platforms', desc: 'Add analytics, diagnostics and new data services to connected products already in the field.' },
      ],
    },
    sectors: ['Manufacturing', 'Energy & utilities', 'Commercial buildings', 'Cold chain & logistics', 'Water & environment', 'Agriculture', 'Smart infrastructure', 'Connected products'],
    faq: [
      {
        question: 'How is this different from your IoT Product Development service?',
        answer:
          'IoT Product Development and Product Engineering (Hardware & IoT) cover designing connected devices: electronics, PCBs and firmware. This Deep Tech service focuses on the intelligence layer: edge AI, sensor fusion, anomaly detection, analytics and edge-cloud architecture, often on top of existing equipment and sensors.',
      },
      {
        question: 'Can you work with the sensors and PLCs we already have?',
        answer:
          'Yes. We connect to existing PLCs, SCADA, BMS and sensors over protocols such as OPC UA, Modbus, BACnet and MQTT, and add sensors only where existing data cannot detect the events you care about.',
      },
      {
        question: 'Do we need labelled failure data for predictive maintenance?',
        answer:
          'Not to start. Unsupervised anomaly detection learns normal behaviour per asset and flags deviations. As failures and repairs are recorded, supervised models and remaining-useful-life estimates can be added.',
      },
      {
        question: 'What happens if the network connection is lost?',
        answer:
          'Edge devices keep detecting and acting locally, buffer data and synchronise when the connection returns. That is a core reason to put intelligence at the edge.',
      },
      {
        question: 'How do you keep connected devices secure?',
        answer:
          'Each device gets its own identity and certificates, traffic is encrypted, firmware and models are signed and updated over the air, and access is least-privilege. Security is designed in from the architecture stage.',
      },
    ],
    articles: [
      { slug: 'edge-ai-vs-cloud-ai-industrial', title: 'Edge AI vs Cloud AI: Choosing the Right Architecture for Industrial Applications', excerpt: 'Latency, bandwidth, reliability, privacy and cost: a framework for deciding where industrial AI should run.' },
      { slug: 'intelligent-sensor-networks-predictive-maintenance', title: 'How Intelligent Sensor Networks Enable Predictive Maintenance', excerpt: 'From choosing sensors to anomaly detection and work orders: how sensor networks turn into fewer breakdowns.' },
    ],
    related: ['/solutions/iot-product-development', '/solutions/product-engineering', '/solutions/predictive-maintenance', '/deep-tech/digital-twins-simulation-engineering'],
  },

  /* ── 6. Robotics ─────────────────────────────────────────────────── */
  {
    slug: 'intelligent-robotics-autonomous-systems',
    path: '/deep-tech/intelligent-robotics-autonomous-systems',
    name: 'Intelligent Robotics & Autonomous Systems',
    short: 'Perception, planning and control software for robots and drones.',
    icon: 'intelligent-robotics-autonomous-systems',
    accent: { base: '#0284c7', bright: '#38bdf8', soft: '#f0f9ff' },
    image: {
      hero: '/deep-tech/intelligent-robotics-autonomous-systems.webp',
      og: '/og/deep-tech-intelligent-robotics-autonomous-systems.jpg',
      alt: 'Isometric warehouse map with storage racks, an autonomous robot scanning with LiDAR, its planned path to a goal and a second robot following its own route',
    },
    seo: {
      title: 'Robotics Software Development: Navigation & ROS 2 | LushWare',
      description:
        'Software intelligence for robots and autonomous systems: navigation, SLAM, path and motion planning, robotic perception, reinforcement learning, multi-robot coordination and simulation with ROS 2.',
      service: 'Robotics and Autonomous Systems Software Development',
    },
    hero: {
      headline: 'The intelligence that lets',
      highlight: 'machines act on their own.',
      description:
        'We develop the software behind autonomous machines: perception, localisation, path and motion planning, control and learning. We integrate it with your robots, drones and vehicles and prove it in simulation before it touches real hardware.',
      tags: ['ROS 2', 'SLAM & Navigation', 'Motion Planning', 'Reinforcement Learning'],
      cta: 'Discuss Your Robot',
    },
    overview: {
      heading: 'Hardware makes a robot possible. Software makes it useful.',
      intro:
        'Robot platforms, drones and autonomous vehicles are increasingly available off the shelf. What differentiates a working deployment is the software intelligence: how the machine perceives its environment, knows where it is, decides what to do and acts safely within defined constraints.',
      blocks: [
        {
          title: 'What it is',
          text: 'Intelligent robotics is the software stack that closes the sense–think–act loop: perception from cameras, LiDAR and other sensors; localisation and mapping; planning of paths and motions; control of actuators; and learning that improves behaviour from experience or simulation.',
        },
        {
          title: 'The problems it solves',
          text: 'Robots that only work in the demo environment. Navigation that fails in dynamic spaces with people. Manual teleoperation for inspection tasks. Fleets that block each other. New tasks that need months of reprogramming. Field testing that is slow, costly and risky.',
        },
        {
          title: 'Why organisations need it',
          text: 'Autonomy extends what a robot can do without a person at the controls, in warehouses, plants, farms, infrastructure and hazardous environments. Robust software is what turns a capable platform into a dependable worker.',
        },
        {
          title: 'Where it applies',
          text: 'Warehouse and intralogistics robots, inspection robots and drones, agricultural machinery, industrial manipulators, service robots, research platforms, and autonomous systems in mining, energy and construction.',
        },
        {
          title: 'How LushWare approaches it',
          text: 'LushWare focuses on software: algorithms, simulation, control software and system integration. We do not manufacture robots. We work with your platform or a commercially available one, build in simulation first, define safety constraints explicitly, and move to hardware-in-the-loop and field trials in measured steps.',
        },
      ],
    },
    signature: {
      kind: 'loop',
      badge: 'Autonomy Stack',
      heading: 'The sense–think–act loop, engineered end to end',
      intro: 'Every autonomous system runs this loop many times a second. Weakness anywhere shows up everywhere, so we design it as a whole.',
      steps: [
        { title: 'Perceive', text: 'Detect obstacles, people, objects and terrain from cameras, LiDAR, radar and depth sensors.' },
        { title: 'Localise & map', text: 'SLAM and sensor fusion so the robot knows where it is, even when GPS is unavailable.' },
        { title: 'Plan', text: 'Global routes and local trajectories that respect kinematics, safety zones and other agents.' },
        { title: 'Act & control', text: 'Controllers that track the plan smoothly and react to disturbances.' },
        { title: 'Learn', text: 'Reinforcement and imitation learning in simulation to improve skills and adapt to new conditions.' },
      ],
    },
    capabilities: {
      heading: 'Technical capabilities',
      intro: 'Algorithms and engineering for autonomous behaviour. Software, simulation and integration, not hardware manufacturing.',
      groups: [
        { title: 'Robot software', items: ['Robot Operating System (ROS / ROS 2)', 'Nav2, MoveIt 2 and behaviour trees', 'Real-time and safety-aware software architecture', 'Hardware drivers and system integration'] },
        { title: 'Navigation', items: ['Autonomous navigation indoors and outdoors', 'SLAM with LiDAR, visual and visual-inertial methods', 'Path planning: A*, Hybrid A*, RRT* and lattice planners', 'Localisation with sensor fusion (EKF/UKF)'] },
        { title: 'Motion & control', items: ['Motion planning for mobile robots and manipulators', 'Control systems: PID, LQR and model predictive control', 'Trajectory optimisation', 'Collision avoidance in dynamic environments'] },
        { title: 'Perception', items: ['Computer vision for detection, segmentation and tracking', 'Sensor fusion of cameras, LiDAR, radar and IMU', 'Point cloud processing', '3D object pose estimation'] },
        { title: 'Learning & decision', items: ['Reinforcement learning with sim-to-real transfer', 'Imitation learning from demonstrations', 'Autonomous decision intelligence and task planning', 'Multi-agent systems and fleet coordination'] },
        { title: 'Simulation & testing', items: ['Robotic simulation in Gazebo, Isaac Sim and Webots', 'Digital twins of robot workcells and sites', 'Scenario-based and regression testing', 'Hardware-in-the-loop validation'] },
      ],
    },
    projects: {
      heading: 'Potential projects you can commission',
      intro: 'Robotics software we can develop and integrate with your platform. We provide the intelligence; you or your hardware partners provide the machine.',
      items: [
        { name: 'Autonomous Navigation Systems', desc: 'Mapping, localisation and navigation stacks that move robots safely through warehouses, plants or outdoor sites.' },
        { name: 'Robot Path Planning & Motion Optimization', desc: 'Planners that find efficient, collision-free paths and smooth, time-optimal motions within kinematic limits.' },
        { name: 'Reinforcement Learning for Robotics', desc: 'Train manipulation, locomotion or navigation policies in simulation and transfer them to real hardware.' },
        { name: 'Autonomous Inspection Systems', desc: 'Robots and drones that follow inspection routes, capture data at the right points and flag anomalies.' },
        { name: 'Drone Intelligence & Navigation Software', desc: 'Mission planning, obstacle avoidance and onboard analytics for UAVs in GPS-denied or complex environments.' },
        { name: 'Robotic Perception Systems', desc: 'Detection, segmentation and pose estimation so robots can recognise and interact with objects and people.' },
        { name: 'Multi-Robot Coordination Platforms', desc: 'Fleet management with task allocation, traffic control and deadlock avoidance for mixed robot fleets.' },
        { name: 'Autonomous Infrastructure Inspection', desc: 'Autonomy for inspecting pipelines, tunnels, towers, solar farms and tanks with repeatable data capture.' },
        { name: 'Robotic Simulation Environments', desc: 'High-fidelity simulation of your robots and sites for development, testing and operator training.' },
        { name: 'Intelligent Robotic Control Software', desc: 'Controllers and behaviour logic that make manipulators and mobile robots precise, safe and adaptable.' },
        { name: 'Sensor Fusion for Autonomous Systems', desc: 'Combine LiDAR, cameras, radar, IMU and wheel odometry into robust state estimates.' },
        { name: 'Autonomous Decision-Making Algorithms', desc: 'Task planning and behaviour trees that decide what to do next under uncertainty and constraints.' },
        { name: 'Robot Learning & Adaptation Systems', desc: 'Learning from demonstrations and experience so robots handle new parts, layouts or conditions.' },
        { name: 'Simulation-Based Robotics Development', desc: 'Continuous integration with simulated scenarios so every software change is tested before field deployment.' },
      ],
    },
    sectors: ['Warehousing & intralogistics', 'Manufacturing', 'Energy & utilities', 'Infrastructure inspection', 'Agriculture', 'Mining & construction', 'Research labs', 'Robotics start-ups'],
    faq: [
      {
        question: 'Do you build robots?',
        answer:
          'No. LushWare develops robotics software — perception, navigation, planning, control, learning and simulation — and integrates it with robots, drones and vehicles that you own or source from manufacturers.',
      },
      {
        question: 'Which robot platforms and frameworks do you work with?',
        answer:
          'We work primarily with ROS 2 and its ecosystem (Nav2, MoveIt 2), and can integrate with proprietary SDKs. Supported platforms depend on available drivers and interfaces, which we assess during feasibility.',
      },
      {
        question: 'Why start in simulation?',
        answer:
          'Simulation lets us develop and test thousands of scenarios quickly and safely, including rare and dangerous ones, before risking hardware. We then validate with hardware-in-the-loop and staged field trials to close the sim-to-real gap.',
      },
      {
        question: 'Is reinforcement learning ready for real robots?',
        answer:
          'For specific skills, yes, especially when trained in simulation with domain randomisation and combined with classical planning and safety layers. We use RL where it outperforms engineered controllers, not by default.',
      },
      {
        question: 'How do you handle safety?',
        answer:
          'Safety constraints such as speed limits, keep-out zones and stop conditions are defined explicitly and enforced by deterministic layers, independent of learned components. Certification of the complete machine remains with the robot manufacturer or integrator.',
      },
    ],
    articles: [
      { slug: 'reinforcement-learning-autonomous-robotics', title: 'How Reinforcement Learning Is Advancing Autonomous Robotics', excerpt: 'What RL adds to robotics, why simulation is central, and how to combine learned skills with classical safety.' },
      { slug: 'path-planning-autonomous-navigation', title: 'Path Planning and Autonomous Navigation: The Intelligence Behind Modern Robots', excerpt: 'Maps, localisation, global and local planners: how a robot gets from A to B without hitting anything.' },
    ],
    related: ['/deep-tech/computer-vision-visual-intelligence', '/deep-tech/iot-edge-ai-intelligent-sensor-systems', '/solutions/autonomous-decision-intelligence', '/industries/logistics-supply-chain'],
  },
]

export const getDeepTechService = (slug: string) => DEEP_TECH_SERVICES.find((s) => s.slug === slug)

/** /deep-tech hub copy. */
export const DEEP_TECH_HUB = {
  title: 'Deep Tech Engineering',
  seo: {
    title: 'Deep Tech Engineering: Vision, Twins, AI & Robotics | LushWare',
    description:
      'LushWare engineers deep tech systems for companies, start-ups and research organisations: computer vision, digital twins, multimodal AI, scientific computing, edge AI and autonomous robotics.',
  },
  image: { hero: '/deep-tech/deep-tech-overview.webp', og: '/og/deep-tech.jpg', alt: 'Mosaic of six deep tech visualisations: machine vision inspection, a building digital twin, multimodal AI, airfoil flow simulation, edge AI sensors and robot path planning' },
  intro:
    'Some problems cannot be solved with forms, workflows and dashboards. They need software that sees, simulates, understands, computes and acts in the physical world. Our Deep Tech practice brings together computer vision, simulation, multimodal AI, scientific computing, edge intelligence and robotics for businesses, start-ups, research organisations and industrial companies.',
  principles: [
    { title: 'Feasibility before promises', text: 'Deep tech carries technical risk. We test feasibility on your data and constraints first, and tell you plainly what is and is not achievable.' },
    { title: 'Measured, not assumed', text: 'Every model and simulation is validated against agreed acceptance criteria and reference data before it is used for decisions.' },
    { title: 'Research rigour, production quality', text: 'We bring the methods of research and the discipline of software engineering: tests, version control, documentation and monitoring.' },
    { title: 'Software, integrated with your hardware', text: 'We build the intelligence and integrate it with your sensors, machines and robots, and with the systems your business already runs.' },
  ],
  audiences: ['CTOs and engineering leaders', 'Start-up founders building technical products', 'R&D directors and research teams', 'Industrial and infrastructure operators'],
}
