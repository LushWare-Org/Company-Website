// New articles, part 2: one per solution (field service, maintenance management, predictive
// maintenance, manufacturing operations management, warehouse management, travel agency
// operations). Each links to its solution page on the client. No invented results, clients or
// statistics.

const { img, ul, ol, tasks, table, callout, figure } = require("./blogSeedHelpers");

const author = { name: "LushWare Team", role: "Solutions Engineering" };

module.exports = [
  /* ── HVAC / MEP maintenance management ──────────────────────────── */
  {
    title: "CMMS vs Field Service Management Software: What HVAC/MEP Teams Need",
    slug: "cmms-vs-field-service-management-software",
    excerpt:
      "Maintenance management (CMMS) and field service management software overlap, but they are built for different businesses. How to tell which one you need, or whether you need both.",
    category: "Commercial MEP",
    tags: ["CMMS", "field service management", "HVAC maintenance", "MEP", "PPM"],
    author,
    coverImage: {
      url: img("/blog/cmms-vs-field-service-management-software.webp"),
      alt: "Two panels side by side: a planned maintenance calendar and a dispatch map with technician routes",
    },
    seo: {
      metaTitle: "CMMS vs Field Service Management Software",
      metaDescription:
        "The difference between CMMS (maintenance management) and field service management software for HVAC and MEP teams, and how to choose the right one.",
      focusKeyword: "CMMS vs field service management",
      keywords: ["HVAC maintenance management software", "CMMS for HVAC", "field service software", "PPM software"],
    },
    content: [
      `<p>HVAC and MEP businesses are often told they need \"maintenance software\". But two quite different kinds of system go by that description. A CMMS (computerised maintenance management system) is built to maintain a defined set of assets over time. Field service management (FSM) software is built to sell, schedule and bill jobs for many customers. Both have work orders, technicians and mobile apps, which is why they are easily confused. Picking the wrong one leads to years of workarounds.</p>`,
      `<h2>The core difference</h2>`,
      table(
        ["", "CMMS / maintenance management", "Field service management"],
        [
          ["Built around", "Assets and their maintenance history", "Customers, jobs and revenue"],
          ["Typical user", "FM providers, maintenance contractors, in-house engineering teams", "Service businesses: HVAC, plumbing, electrical contractors"],
          ["Main work", "Planned preventive maintenance (PPM), reactive tickets under SLA, condition monitoring", "Booking, dispatch, quoting, invoicing, service agreements"],
          ["Key question", "Is every asset maintained to plan and evidence recorded?", "Is every job done quickly, billed and paid?"],
          ["Success measure", "PPM completion, SLA performance, asset uptime", "Jobs per day, first-time fix, revenue per technician"],
        ],
      ),
      `<h2>Signs you need maintenance management</h2>`,
      ul(
        "You maintain the same buildings or plant year after year under contracts or as an in-house team.",
        "Clients or auditors ask for evidence that every PPM visit happened.",
        "SLA response and resolution times are in your contracts.",
        "You need an asset register with history, documents and condition per asset.",
        "BMS alarms or sensor readings should become work orders.",
      ),
      `<h2>Signs you need field service management</h2>`,
      ul(
        "Most of your work comes from new calls and bookings from many customers.",
        "Dispatching the right technician quickly is your daily challenge.",
        "Quotes, upsells and same-day invoicing drive your revenue.",
        "Maintenance agreements are a product you sell to homeowners or small businesses.",
      ),
      callout("info", "<strong>Many contractors need both.</strong> A business that sells maintenance contracts to commercial clients and also takes reactive service calls has asset-centred and job-centred work. The two can share one platform, with customers, assets and technicians in common."),
      `<h2>Features to compare</h2>`,
      table(
        ["Feature", "Matters most for"],
        [
          ["Asset register with QR tags and history", "Maintenance management"],
          ["PPM calendars generated from contracts", "Maintenance management"],
          ["SLA timers and escalation", "Maintenance management"],
          ["Dispatch board and route optimisation", "Field service management"],
          ["On-site quotes and payments", "Field service management"],
          ["Mobile job cards with photos and sign-off", "Both"],
          ["Spare parts and stock", "Both"],
          ["Client portal and reports", "Both"],
        ],
      ),
      `<h2>Questions to ask before you choose</h2>`,
      ol(
        "What percentage of our work is planned, and what percentage is reactive or new business?",
        "Do our contracts specify PPM frequencies and SLA times?",
        "Who are our clients: asset owners and FM groups, or homeowners and small businesses?",
        "Do we need to connect to BMS, sensors or a client's own CAFM?",
        "Which reports do clients and managers ask for every month?",
      ),
      `<p>LushWare builds both. Our <a href="/solutions/hvac-mep-maintenance-management">HVAC / MEP maintenance management software</a> covers asset registers, PPM, SLA tickets, mobile job cards and client reporting. Our <a href="/solutions/hvac-mep-service-software">HVAC / MEP field service management software</a> covers booking, dispatch, quoting and invoicing. See also our guide to <a href="/blog/ppm-schedule-commercial-hvac-mep">PPM schedules for commercial HVAC &amp; MEP</a>, or <a href="/contact">tell us how your work is split</a>.</p>`,
    ],
  },

  /* ── Manufacturing operations management ────────────────────────── */
  {
    title: "What Is Manufacturing Operations Management (MOM)? MOM vs MES vs ERP",
    slug: "manufacturing-operations-management-mom-vs-mes-vs-erp",
    excerpt:
      "Where manufacturing operations management sits between the ERP and the shop floor, how it differs from MES, and which functions to implement first.",
    category: "Manufacturing",
    tags: ["manufacturing operations management", "MOM", "MES", "ERP", "OEE"],
    featured: true,
    author,
    coverImage: {
      url: img("/blog/manufacturing-operations-management-mom-vs-mes-vs-erp.webp"),
      alt: "Three stacked layers: business planning at the top, operations management in the middle and machines at the bottom",
    },
    seo: {
      metaTitle: "Manufacturing Operations Management: MOM vs MES vs ERP",
      metaDescription:
        "What manufacturing operations management (MOM) is, how it differs from MES and ERP, its core functions and which ones to implement first.",
      focusKeyword: "manufacturing operations management",
      keywords: ["MOM software", "MOM vs MES", "MES vs ERP", "shop floor software"],
    },
    content: [
      `<p>Most manufacturers have an ERP that knows what should be made and an operation on the shop floor that knows what is really happening. The gap between the two is where schedules break, OEE is guessed and batches cannot be traced in a hurry. Manufacturing operations management (MOM) is the name for the systems and processes that close that gap. This guide explains what MOM covers, how it relates to MES and ERP, and where to start.</p>`,
      `<h2>The three layers</h2>`,
      `<p>A common way to describe manufacturing systems is in layers, as in the ISA-95 standard:</p>`,
      table(
        ["Layer", "Typical system", "Time scale", "Answers"],
        [
          ["Business planning", "ERP", "Weeks and months", "What do we need to make, buy and ship?"],
          ["Manufacturing operations", "MOM / MES", "Shifts, hours, minutes", "What is being made now, how well, and to what quality?"],
          ["Control", "PLCs, SCADA, machines", "Seconds and milliseconds", "How does the machine run?"],
        ],
      ),
      `<p>MOM sits in the middle layer. It takes orders from the ERP, turns them into a feasible plan for the shop floor, tracks execution, performance and quality, and reports the results back.</p>`,
      `<h2>MOM vs MES</h2>`,
      `<p>The terms overlap. MES (manufacturing execution system) traditionally refers to the software that tracks and controls production execution. MOM is the broader term for all operations activities in that middle layer: production, quality, maintenance and inventory operations. In practice, many vendors and buyers use the terms interchangeably. What matters is which functions you need, not the label.</p>`,
      `<h2>Core functions</h2>`,
      table(
        ["Function", "What it does"],
        [
          ["Scheduling", "Sequences orders across machines, shifts and changeovers within real capacity"],
          ["Work order execution", "Releases jobs with instructions, materials and targets to each workstation"],
          ["Performance (OEE)", "Measures availability, performance and quality, and classifies losses"],
          ["Quality", "Records inspections and SPC, and holds product that is out of limits"],
          ["Traceability", "Links materials, machines, operators and results to each batch or serial number"],
          ["ERP integration", "Receives orders and posts completions, scrap and consumption back"],
        ],
      ),
      figure({
        src: img("/hero4/iot2.jpg"),
        alt: "Engineer connecting machines to production monitoring software",
        caption: "Machine data is the foundation: without it, MOM relies on manual entry and inherits its errors.",
        width: 80,
      }),
      `<h2>Where to start</h2>`,
      `<p>A full MOM implementation across a plant is a large project. Most manufacturers get value faster by starting with one function on one line, chosen by the biggest pain:</p>`,
      ul(
        "<strong>If capacity is the problem</strong>, start with automatic OEE and downtime tracking. Our guide on <a href=\"/blog/how-to-calculate-oee\">how to calculate OEE</a> explains the measure.",
        "<strong>If schedules keep breaking</strong>, start with finite-capacity scheduling connected to the ERP.",
        "<strong>If quality or recalls are the risk</strong>, start with inspections and batch traceability.",
        "<strong>If the ERP is always wrong</strong>, start with work order tracking and automatic completions.",
      ),
      callout("info", "<strong>Connect machines early.</strong> Whichever function you start with, capturing machine signals automatically (rather than relying on operators typing counts) makes every later function more accurate."),
      `<h2>Build, buy or both?</h2>`,
      `<p>Packaged MES products suit plants whose processes match the product's assumptions. Plants with unusual processes, mixed old and new equipment or specific reporting needs often do better with a system built around their operation, integrated with the ERP and any existing tools. A phased approach, one function and one line at a time, works for both.</p>`,
      `<p>LushWare builds <a href="/solutions/manufacturing-operations-management">manufacturing operations management software</a>: scheduling, work orders, live OEE and downtime, quality and traceability, connected to your ERP and machines. It is part of our wider <a href="/industries/manufacturing">manufacturing software</a> work, alongside <a href="/solutions/predictive-maintenance">predictive maintenance</a>. <a href="/contact">Pick one line and we will show you what it looks like</a>.</p>`,
    ],
  },

  /* ── Predictive maintenance application ─────────────────────────── */
  {
    title: "How a Predictive Maintenance Application Works, from Sensor to Work Order",
    slug: "predictive-maintenance-application-sensor-to-work-order",
    excerpt:
      "The building blocks of a predictive maintenance application: data capture, baselines, anomaly detection, remaining useful life and the link to your maintenance system.",
    category: "Manufacturing",
    tags: ["predictive maintenance", "condition monitoring", "remaining useful life", "anomaly detection", "CMMS"],
    author,
    coverImage: {
      url: img("/blog/predictive-maintenance-application-sensor-to-work-order.webp"),
      alt: "A vibration signal with an anomaly highlighted, leading to a declining health curve and a work order card",
    },
    seo: {
      metaTitle: "How a Predictive Maintenance Application Works",
      metaDescription:
        "The building blocks of a predictive maintenance application: sensors, baselines, anomaly detection, remaining useful life and automatic work orders.",
      focusKeyword: "predictive maintenance application",
      keywords: ["predictive maintenance software", "remaining useful life", "condition monitoring", "machine failure prediction"],
    },
    content: [
      `<p>A predictive maintenance application has one job: tell the maintenance team about a developing failure early enough to plan the repair, instead of reacting to a breakdown. Behind that simple goal is a chain of components, from sensors to models to work orders. Each link has to work for the whole chain to be useful. Here is how the chain fits together.</p>`,
      `<h2>1. Data capture</h2>`,
      `<p>Predictions are only as good as the signals behind them. Typical sources are vibration, temperature, current, pressure and flow sensors, plus run hours, load and alarms from PLCs or SCADA. For older machines, retrofit sensors and an edge gateway are often the quickest route. The gateway buffers data when the network drops and can pre-process high-frequency signals such as vibration so only useful features leave the site.</p>`,
      `<h2>2. Baselines per asset and operating mode</h2>`,
      `<p>A pump at full load and the same pump at half load look different, and both are normal. The application first learns what normal looks like for each asset in each operating mode, from historical and live data. Without this, alerts fire every time production changes.</p>`,
      `<h2>3. Anomaly detection</h2>`,
      `<p>Once a baseline exists, the application scores how far current behaviour is from normal. Anomaly detection does not need examples of past failures, which makes it the practical starting point for most sites: many assets have never failed in a recorded way.</p>`,
      `<h2>4. Diagnosis and remaining useful life</h2>`,
      `<p>Where enough history exists, models go further: identifying the likely failure mode (bearing wear, imbalance, misalignment, fouling) and estimating remaining useful life, the time left before the asset is likely to fail. These estimates come with uncertainty and should be shown that way.</p>`,
      table(
        ["Capability", "Needs", "Gives you"],
        [
          ["Threshold alerts", "Sensor data and limits", "Warnings when a reading is already out of range"],
          ["Anomaly detection", "Normal operating history", "Early warning of unusual behaviour"],
          ["Failure mode diagnosis", "Labelled examples or engineering rules", "A likely cause to check"],
          ["Remaining useful life", "Run-to-failure or degradation history", "Time to plan the repair"],
        ],
      ),
      `<h2>5. Prioritisation</h2>`,
      `<p>Not every warning is equally urgent. The application ranks warnings by asset criticality and production impact, so the team looks first at the asset whose failure would stop a line.</p>`,
      `<h2>6. The link to work orders</h2>`,
      `<p>This is where many projects fall short. A warning on a dashboard is easy to ignore; a work order in the maintenance system, with the readings and trend attached and a suggested window, gets planned. The application should integrate with the CMMS you already use, rather than becoming another screen to check.</p>`,
      callout("info", "<strong>Close the loop.</strong> When the repair is done, record what was found. That feedback tells you which warnings were right and improves the models over time."),
      `<h2>Start small, then scale</h2>`,
      tasks(
        "Choose a handful of critical assets with a history of costly failures.",
        "Check which data already exists and where sensors are needed.",
        "Run anomaly detection in parallel with current maintenance for a few months.",
        "Review every warning with the maintenance team.",
        "Connect warnings to work orders and extend to the next assets.",
      ),
      `<p>LushWare builds the <a href="/solutions/predictive-maintenance">predictive maintenance application</a> end to end: sensors and edge gateways, models, dashboards and integration with your maintenance system. For the sensing side, see our article on <a href="/blog/intelligent-sensor-networks-predictive-maintenance">intelligent sensor networks</a>, or explore our <a href="/deep-tech/iot-edge-ai-intelligent-sensor-systems">IoT and edge AI</a> work. <a href="/contact">Tell us which assets worry you most</a>.</p>`,
    ],
  },

  /* ── Warehouse management software ──────────────────────────────── */
  {
    title: "Warehouse Slotting: How to Place Stock for Faster, Safer Picking",
    slug: "warehouse-slotting-optimization",
    excerpt:
      "Where each item lives in a warehouse decides how far pickers walk. A practical guide to slotting: velocity, cube, affinity, re-slotting and what warehouse management software automates.",
    category: "Logistics",
    tags: ["warehouse slotting", "warehouse management software", "picking", "WMS", "warehouse layout"],
    author,
    coverImage: {
      url: img("/blog/warehouse-slotting-optimization.webp"),
      alt: "Isometric warehouse racks with fast-moving items highlighted near the dispatch area",
    },
    seo: {
      metaTitle: "Warehouse Slotting: Place Stock for Faster Picking",
      metaDescription:
        "A practical guide to warehouse slotting: ranking items by velocity, cube and affinity, golden zones, re-slotting and what WMS software automates.",
      focusKeyword: "warehouse slotting",
      keywords: ["slotting optimization", "warehouse layout", "pick path", "warehouse management software"],
    },
    content: [
      `<p>In most warehouses, picking is the most labour-intensive activity, and much of picking time is walking. Where each item is stored decides how far pickers walk, how often they bend or reach, and how often they make mistakes. Slotting is the practice of deciding those locations deliberately. Done well, it is one of the cheapest ways to make a warehouse faster, because it changes the layout of stock, not the building.</p>`,
      `<h2>The three inputs to slotting</h2>`,
      table(
        ["Input", "What it means", "Why it matters"],
        [
          ["Velocity", "How often an item is picked (pick lines, not units)", "Fast movers belong closest to the dispatch area"],
          ["Cube and weight", "The size and weight of each item and its pick quantity", "Decides which location type fits, and keeps heavy items low"],
          ["Affinity", "Items often ordered together", "Placing them near each other shortens multi-line orders"],
        ],
      ),
      `<h2>Step 1: rank items by velocity</h2>`,
      `<p>Count pick lines per item over a representative period, such as the last three months, adjusted for seasonality. A common pattern is that a small share of items accounts for most picks. Those items deserve the best locations.</p>`,
      `<h2>Step 2: define your golden zone</h2>`,
      `<p>The golden zone is the set of locations that are fastest and safest to pick from: close to the start and end of pick routes, and at waist to shoulder height. Fast movers go there. Slow movers go higher, lower or further away.</p>`,
      `<h2>Step 3: match items to location types</h2>`,
      ul(
        "Large or heavy fast movers: floor-level pallet locations near dispatch.",
        "Small fast movers: shelving or flow racks in the golden zone.",
        "Slow movers: upper levels and distant aisles.",
        "Hazardous or high-value items: dedicated, controlled areas.",
      ),
      `<h2>Step 4: use affinity</h2>`,
      `<p>Items that are frequently ordered together, such as a product and its accessories, should be close to each other. Order history shows these pairs. Affinity is most useful for multi-line orders, such as e-commerce baskets or retail replenishment.</p>`,
      callout("success", "<strong>Slotting is never finished.</strong> Demand changes with seasons, promotions and new products. Plan regular re-slotting, moving the items that have changed most rather than rearranging everything."),
      `<h2>What a WMS automates</h2>`,
      table(
        ["Task", "Manual approach", "With a WMS"],
        [
          ["Velocity analysis", "Exporting order history to spreadsheets", "Continuous, per item and per period"],
          ["Put-away", "Operator chooses a location", "System directs each item to the best free location"],
          ["Re-slotting", "An annual project", "Suggested moves ranked by benefit"],
          ["Pick paths", "Pickers decide the route", "Optimised routes and batch picking"],
        ],
      ),
      `<p>Slotting works best with accurate stock locations, which is why it usually comes after the basics of a WMS: scanned receiving, directed put-away and location-level inventory. Our <a href="/blog/wms-implementation-checklist">WMS implementation checklist</a> covers those foundations.</p>`,
      `<p>LushWare builds <a href="/solutions/warehouse-management">warehouse management software</a> around your flow: receiving, directed put-away, slotting, picking, packing and shipping, connected to your ERP or online store. It is part of our <a href="/industries/logistics-supply-chain">logistics and supply chain software</a>. <a href="/contact">Tell us how your warehouse runs today</a>.</p>`,
    ],
  },

  /* ── Travel agency operations ───────────────────────────────────── */
  {
    title: "Travel Agency Operations: Automating the Journey from Enquiry to Trip",
    slug: "travel-agency-operations-automation",
    excerpt:
      "Where time goes in a travel agency, from enquiry and quoting to bookings, payments and on-trip operations, and which steps are worth automating first.",
    category: "Travel & Tourism",
    tags: ["travel agency operations", "travel agency software", "tour operators", "DMC", "automation"],
    author,
    coverImage: {
      url: img("/blog/travel-agency-operations-automation.webp"),
      alt: "A travel route connecting stages from enquiry and quote to booking, payment and trip, with a plane path above",
    },
    seo: {
      metaTitle: "Travel Agency Operations: Automate Enquiry to Trip",
      metaDescription:
        "Where time goes in travel agency operations, from enquiry to quote, booking, payments and on-trip operations, and which steps to automate first.",
      focusKeyword: "travel agency operations",
      keywords: ["travel agency operations management", "tour operator software", "DMC operations", "travel booking automation"],
    },
    content: [
      `<p>A travel agency, tour operator or DMC sells experiences, but most of its working day is operations: answering enquiries, building quotes, chasing suppliers, tracking payments and handling changes. Each step involves several people and systems, and each handover is a chance for delay or error. Looking at the whole journey from enquiry to trip shows where automation saves the most time.</p>`,
      `<h2>The journey, step by step</h2>`,
      table(
        ["Step", "Where time goes", "What can be automated"],
        [
          ["Enquiry", "Reading messages from web, email and messaging apps and asking follow-up questions", "Capturing every enquiry in one place; an AI agent that gathers trip details"],
          ["Quote", "Building itineraries, looking up rates, calculating prices and markups", "Itineraries from contracted rates, automatic pricing, branded quotes"],
          ["Booking", "Requesting each service from suppliers and confirming", "Supplier requests and vouchers generated on confirmation"],
          ["Payments", "Tracking deposits, balances and supplier payments", "Payment links, reminders and per-trip financial tracking"],
          ["Operations", "Rooming lists, transfers, guides and last-minute changes", "Schedules shared with suppliers; changes pushed automatically"],
          ["After the trip", "Feedback, reviews and repeat offers", "Automated follow-ups and CRM campaigns"],
        ],
      ),
      `<h2>Start with the quote</h2>`,
      `<p>For most agencies the quote is the biggest bottleneck and the biggest opportunity. Response time affects whether the client books, and building a multi-day itinerary by hand from rate sheets takes skilled staff a long time. A system that holds contracted rates, applies markups and seasonal rules, and produces a branded quote in minutes changes the economics of every enquiry.</p>`,
      `<h2>Then connect quote to booking</h2>`,
      `<p>Once a quote is accepted, the same data should drive the bookings: supplier requests, confirmations and vouchers generated from the itinerary, not typed again. This removes a common source of errors, such as a wrong date or room type passed to a supplier.</p>`,
      callout("info", "<strong>One trip record.</strong> The most valuable design choice is a single record per trip that holds the itinerary, bookings, payments, documents and communications. Every team works from it, and nobody has to ask where things stand."),
      `<h2>Use AI where it saves skilled time</h2>`,
      ul(
        "Answering common questions about destinations, visas and inclusions from your own content.",
        "Qualifying enquiries by asking for dates, budget, party size and interests.",
        "Drafting quote descriptions and replies for consultants to review.",
        "Recommending options and prices based on season and demand.",
      ),
      `<p>AI works best on top of good operational data, so it usually follows the quote and booking foundations.</p>`,
      `<h2>B2B agents and partners</h2>`,
      `<p>If you sell through other agents, a B2B portal lets them search your rates and availability, request bookings and download quotes themselves. It turns phone and email requests into structured bookings that go straight into your operations.</p>`,
      figure({
        src: img("/work2/yomaldives.webp"),
        alt: "Yomaldives B2B portal for travel agents shown on laptop and mobile screens",
        caption: "A B2B portal we built for Yomaldives lets travel agents search trade rates and request bookings.",
        width: 80,
      }),
      `<p>LushWare builds <a href="/solutions/travel-agency-software">travel agency operations management software</a>: quotes, bookings, suppliers, payments, B2B portals and travel CRM, built around how your agency works. See our <a href="/work">delivered travel platforms</a> and the guide to <a href="/blog/tour-operator-software-features">tour operator software features</a>, or explore our <a href="/industries/tourism-hospitality">tourism and hospitality software</a>. <a href="/contact">Tell us where your team spends the most time</a>.</p>`,
    ],
  },

  /* ── HVAC / MEP field service management ────────────────────────── */
  {
    title: "Field Service Dispatch: How HVAC Contractors Fit More Jobs into a Day",
    slug: "field-service-dispatch-optimization-hvac",
    excerpt:
      "How dispatching decides how many jobs an HVAC team completes: skills matching, zones, drive time, emergencies and what dispatch software automates.",
    category: "Field Service",
    tags: ["field service dispatch", "HVAC dispatch", "scheduling", "field service management", "technicians"],
    author,
    coverImage: {
      url: img("/blog/field-service-dispatch-optimization-hvac.webp"),
      alt: "A map grid with job pins and optimised technician routes between them",
    },
    seo: {
      metaTitle: "Field Service Dispatch for HVAC Contractors",
      metaDescription:
        "How HVAC contractors improve dispatch: skills matching, zones, drive time, emergencies and van stock, and what field service dispatch software automates.",
      focusKeyword: "field service dispatch",
      keywords: ["HVAC dispatch software", "technician scheduling", "route optimization", "field service management software"],
    },
    content: [
      `<p>For an HVAC contractor, the dispatch board decides the day. The same team of technicians can complete noticeably more or fewer jobs depending on who is sent where, in what order and with which parts. In peak season, when phones ring all day, good dispatching is the difference between a busy day and a chaotic one. Here is what goes into it, and what software can take off the dispatcher's plate.</p>`,
      `<h2>The five factors behind every dispatch decision</h2>`,
      table(
        ["Factor", "Question", "What goes wrong without it"],
        [
          ["Skills", "Is this technician qualified for this equipment and job type?", "Return visits because the wrong person was sent"],
          ["Location", "Who is nearest, or heading that way?", "Hours lost driving across town"],
          ["Time windows", "When is the customer available, and how long will the job take?", "Missed appointments and overtime"],
          ["Priority", "Is this an emergency, an agreement customer or a routine visit?", "Urgent jobs waiting behind routine ones"],
          ["Parts", "Does the van carry what the job is likely to need?", "A second trip for a part"],
        ],
      ),
      `<h2>Zones and route planning</h2>`,
      `<p>Assigning technicians to zones for routine work keeps drive time down and builds familiarity with customers. Within a zone, ordering jobs to minimise driving, while respecting appointment windows, adds more time back to the day. Software can calculate this continuously as jobs are added, cancelled or run long.</p>`,
      `<h2>Handling emergencies without wrecking the schedule</h2>`,
      `<p>Emergency calls (no heat in winter, no cooling in a heatwave) are high-value and time-critical. Good dispatching reserves some capacity in peak season and inserts emergencies where they cost least: the nearest qualified technician whose next job can move without breaking a promise to another customer.</p>`,
      callout("success", "<strong>Tell customers what is happening.</strong> Automatic \"on my way\" messages with an arrival time reduce calls to the office and no-access visits."),
      `<h2>Estimating job duration</h2>`,
      `<p>Schedules fail when job lengths are guesses. Recording actual durations by job type, equipment and technician makes estimates better over time. AI can help here: models trained on your own job history can predict duration more accurately than a fixed default, which keeps the rest of the day on track.</p>`,
      `<h2>What dispatch software automates</h2>`,
      ul(
        "Suggesting the best technician for each job by skills, location, availability and van stock.",
        "Ordering each technician's day to reduce drive time.",
        "Re-planning when a job runs long or an emergency comes in.",
        "Sending customers confirmation, reminder and \"on my way\" messages.",
        "Showing live technician status on a map.",
      ),
      `<p>The dispatcher stays in control: software proposes, people decide. The goal is to remove the repetitive calculations so the dispatcher can focus on exceptions and customers.</p>`,
      `<h2>Start with your data</h2>`,
      ol(
        "Record skills and certifications for every technician.",
        "Define zones that match where your customers are.",
        "Track actual job durations by job type.",
        "Agree priority rules for emergencies and agreement customers.",
        "Then let software apply them every time.",
      ),
      `<p>LushWare builds <a href="/solutions/hvac-mep-service-software">HVAC / MEP field service management software</a> with a dispatch board, technician app, quoting, invoicing and service agreements, built around how your business works. See our guide to <a href="/blog/hvac-maintenance-agreements">HVAC maintenance agreements</a> or explore <a href="/industries/field-service">field service software</a> for trades. <a href="/contact">Show us your busiest day</a>.</p>`,
    ],
  },
];
