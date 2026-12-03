// New articles, part 1: Research & Development services and the newer industries
// (industrial HVAC & MEP, construction, growing businesses). Each links to its page on
// the client. No invented results, clients or statistics.

const { img, ul, ol, tasks, table, callout, figure } = require("./blogSeedHelpers");

const author = { name: "LushWare Team", role: "Research & Engineering" };
const RD = "/research-development";
const FEAS = "/research-development/applied-research-feasibility-studies";
const POC = "/research-development/rd-prototyping-proof-of-concept";
const R2P = "/research-development/research-to-production-engineering";
const PARTNER = "/research-development/rd-partnership-embedded-research-teams";

module.exports = [
  /* ── R&D 1: TRL ─────────────────────────────────────────────────── */
  {
    title: "Technology Readiness Levels (TRL) Explained for R&D Projects",
    slug: "technology-readiness-levels-trl-explained",
    excerpt:
      "What each of the nine technology readiness levels means in practice, how to tell which level your idea is at, and which kind of R&D work moves it to the next one.",
    category: "Research & Development",
    tags: ["TRL", "technology readiness levels", "R&D", "deep tech", "innovation"],
    featured: true,
    author,
    coverImage: {
      url: img("/blog/technology-readiness-levels-trl-explained.webp"),
      alt: "Nine rising bars representing technology readiness levels, with ranges highlighted for research, prototyping and production",
    },
    seo: {
      metaTitle: "Technology Readiness Levels (TRL) Explained",
      metaDescription:
        "The nine technology readiness levels in plain language: what each TRL means, how to assess your project and which R&D work moves it forward.",
      focusKeyword: "technology readiness levels",
      keywords: ["TRL scale", "TRL 1 to 9", "R&D maturity", "technology maturity assessment"],
    },
    content: [
      `<p>Every deep tech project starts with an idea that might work. Between that idea and a system running in production sits a long chain of questions: is the physics sound, does the algorithm work on real data, does it survive real conditions, can it be operated and maintained? Technology readiness levels (TRL) give that chain a shared vocabulary. Originally developed for space programmes and now used widely by research funders and engineering teams, the TRL scale describes how mature a technology is on a scale from 1 to 9. This guide explains each level in practical terms and how to use the scale to plan R&D work.</p>`,
      `<h2>The nine levels in plain language</h2>`,
      table(
        ["TRL", "Name", "What it means in practice"],
        [
          ["1", "Basic principles observed", "The underlying science or method is known. Nothing has been built for your problem yet."],
          ["2", "Technology concept formulated", "A specific application is described: how the method could solve your problem, on paper."],
          ["3", "Experimental proof of concept", "Analysis or experiments show the key function works, usually on a small or simplified dataset."],
          ["4", "Validated in the lab", "Components work together in a controlled environment, with realistic but curated data."],
          ["5", "Validated in a relevant environment", "The prototype is tested with real data, sensors or hardware that resemble production conditions."],
          ["6", "Demonstrated in a relevant environment", "A representative system runs end to end in conditions close to the real ones."],
          ["7", "Demonstrated in the operational environment", "The system runs in the real environment, for example on the production line, under supervision."],
          ["8", "System complete and qualified", "The system has passed acceptance tests and is ready for routine use."],
          ["9", "Proven in operation", "The system has run successfully in production over time."],
        ],
      ),
      `<h2>Why the scale matters</h2>`,
      `<p>The value of TRL is not the number itself. It is the discipline of asking what evidence exists for the claim that something works, and under which conditions. Many projects fail because they jump from TRL 3, a promising notebook, straight to a production rollout, skipping the levels where real-world data, edge cases and integration problems appear. Others stall at TRL 4 because nobody planned the engineering needed to move beyond the lab.</p>`,
      ul(
        "<strong>For decision-makers</strong>, TRL turns a vague question (\"is this ready?\") into a specific one (\"what has been demonstrated, and where?\").",
        "<strong>For engineering teams</strong>, it clarifies what the next piece of work must prove, which keeps scope honest.",
        "<strong>For funding and grant applications</strong>, many programmes ask for the current and target TRL, so having a clear assessment saves time.",
      ),
      `<h2>How to assess where your project is</h2>`,
      `<p>Assessing TRL is about evidence, not optimism. Ask these questions in order and stop at the first one you cannot answer with a clear yes:</p>`,
      ol(
        "Is there published or proven evidence that the underlying method works for problems like yours?",
        "Is there a written concept describing how it would solve your specific problem, with inputs, outputs and constraints?",
        "Has an experiment shown the key function working, even on a small or simplified dataset?",
        "Have the components been tested together on realistic data in a controlled setting?",
        "Has it been tested with real data, sensors or hardware close to production conditions?",
        "Has a representative system run end to end in those conditions?",
        "Has it run in the real operational environment?",
      ),
      `<p>The level is the last question you could answer yes to. Be strict: \"it worked on the vendor's demo data\" is not the same as \"it worked on ours\".</p>`,
      callout(
        "info",
        "<strong>A common trap:</strong> results on a clean, hand-picked dataset (TRL 3–4) are often presented as if the system were ready for production (TRL 7–8). The gap between the two is where most of the engineering effort and risk sit.",
      ),
      `<h2>Which R&D work moves a project forward</h2>`,
      `<p>Different ranges of the scale need different kinds of work. Matching the work to the level avoids both over-engineering early ideas and under-engineering late ones.</p>`,
      table(
        ["Range", "Main question", "Typical work"],
        [
          ["TRL 1–3", "Can this be done, and how?", `Literature and prior-art review, data audit, baseline experiments and a feasibility report (<a href="${FEAS}">applied research and feasibility studies</a>).`],
          ["TRL 3–5", "Does it work in our conditions?", `A working prototype on your data, sensors or hardware, measured against agreed criteria (<a href="${POC}">R&D prototyping and proof of concept</a>).`],
          ["TRL 5–9", "Can we run it reliably?", `Production engineering: tests, performance, monitoring, deployment and handover (<a href="${R2P}">research-to-production engineering</a>).`],
        ],
      ),
      figure({
        src: img("/hero6/research-development.webp"),
        alt: "Researcher examining a prototype circuit board beside a laptop and lab flask, surrounded by experiment charts",
        caption: "Early levels are about evidence; later levels are about engineering. Both need planning.",
        width: 70,
      }),
      `<h2>Using TRL to plan stages and budgets</h2>`,
      `<p>The most practical use of the scale is to break a project into stages with clear exit criteria. Each stage should state the target TRL, what evidence will show it has been reached, and what decision follows. For example: \"By the end of the feasibility stage we will know, on 2,000 labelled images from our line, whether the defect classes we care about can be detected with the recall we need. If yes, we fund a prototype on one station.\"</p>`,
      tasks(
        "Write down the current TRL and the evidence behind it.",
        "Set a target TRL for the next stage, not for the whole project.",
        "Agree measurable exit criteria before work starts.",
        "Decide in advance what happens if the criteria are not met.",
        "Plan the engineering for the next range before the current one ends.",
      ),
      `<p>This gated approach limits risk: you invest in the next level only when the evidence justifies it, and an idea that does not work is stopped early and cheaply.</p>`,
      `<h2>How LushWare uses the scale</h2>`,
      `<p>Our <a href="${RD}">Research &amp; Development services</a> are organised around the TRL scale: feasibility studies for TRL 1–3, prototypes for TRL 3–5, research-to-production engineering for TRL 5–9, and <a href="${PARTNER}">long-term R&amp;D partnerships</a> that cover the whole range. They apply to every <a href="/deep-tech">deep tech discipline</a> we work in, from computer vision to robotics. <a href="/contact">Tell us where your idea is today</a> and we will suggest the right next step.</p>`,
    ],
  },

  /* ── R&D 2: PoC vs prototype vs MVP ─────────────────────────────── */
  {
    title: "Proof of Concept vs Prototype vs MVP: Which One Do You Need?",
    slug: "proof-of-concept-vs-prototype-vs-mvp",
    excerpt:
      "Three terms that are often used interchangeably but answer different questions. How to tell which one your project needs, and what each should deliver.",
    category: "Research & Development",
    tags: ["proof of concept", "prototype", "MVP", "R&D", "product development"],
    author,
    coverImage: {
      url: img("/blog/proof-of-concept-vs-prototype-vs-mvp.webp"),
      alt: "Three stages drawn as a sketch, a wireframe box and a finished product, connected by arrows",
    },
    seo: {
      metaTitle: "Proof of Concept vs Prototype vs MVP",
      metaDescription:
        "The difference between a proof of concept, a prototype and an MVP: the question each answers, what it should deliver and how to choose for your project.",
      focusKeyword: "proof of concept vs prototype",
      keywords: ["proof of concept", "prototype vs MVP", "PoC", "minimum viable product"],
    },
    content: [
      `<p>\"Let's start with a proof of concept\" is one of the most common sentences in technology projects, and one of the most ambiguous. Sometimes it means a quick experiment; sometimes a clickable demo; sometimes a stripped-down product for real customers. Those are three different things with different costs, timelines and success criteria. Choosing the wrong one wastes money and, worse, answers the wrong question.</p>`,
      `<h2>Three questions, three deliverables</h2>`,
      table(
        ["", "Proof of concept", "Prototype", "MVP"],
        [
          ["Question it answers", "Can the core idea work at all?", "Does it work in our conditions, and how would it work for users?", "Will people use and pay for it?"],
          ["Audience", "The technical team and decision-makers", "Internal stakeholders and selected users", "Real customers or users"],
          ["Typical scope", "One key function, often on limited data", "A working version of the main flow on real data or hardware", "The smallest complete product that delivers value"],
          ["Quality bar", "Evidence, not polish", "Representative, not production-hardened", "Reliable enough for real use"],
          ["Ends with", "A yes/no on feasibility and a list of risks", "Measured results and a decision on the next stage", "Usage data and a product roadmap"],
        ],
      ),
      `<h2>When you need a proof of concept</h2>`,
      `<p>A proof of concept is for technical risk. If nobody knows whether the core idea can work (whether a model can detect a defect from images, whether a sensor can pick up the signal you need, whether an optimisation can run fast enough), test that first, in isolation, before building anything around it.</p>`,
      ul(
        "Keep the scope to the riskiest assumption only.",
        "Use real data where possible, even a small sample.",
        "Define in advance what result counts as success.",
        "Accept that a clear \"no\" is a good outcome: it saves the cost of building the wrong thing.",
      ),
      `<p>In deep tech projects this often follows or overlaps with a <a href="/research-development/applied-research-feasibility-studies">feasibility study</a>, which also reviews published methods and the data you have.</p>`,
      `<h2>When you need a prototype</h2>`,
      `<p>A prototype is for integration and real-world risk. The core idea works; the question now is whether it still works with your sensors, your data quality, your lighting, your network and your users. A good prototype runs the main flow end to end on representative inputs and is measured against agreed criteria.</p>`,
      callout(
        "success",
        "<strong>Measure, do not demo.</strong> A prototype that only looks good in a live demo has not answered its question. Agree the metrics (accuracy, latency, false alarm rate, time saved) before it is built, and report them honestly afterwards.",
      ),
      `<p>Our <a href="/research-development/rd-prototyping-proof-of-concept">R&amp;D prototyping and proof of concept</a> service covers both stages and always ends with an evaluation report and a recommendation.</p>`,
      `<h2>When you need an MVP</h2>`,
      `<p>An MVP (minimum viable product) is for market risk. The technology works; the question is whether people will adopt it. An MVP is a real product, used by real customers, so it needs production-grade basics: security, reliability, support and the ability to change quickly based on feedback. It is smaller than the final product, not lower in quality.</p>`,
      `<h2>Common mistakes</h2>`,
      ol(
        "<strong>Building an MVP when the technical risk is unresolved.</strong> If the core algorithm might not work, a polished product around it is wasted effort.",
        "<strong>Treating a prototype as production code.</strong> Prototypes take shortcuts on purpose. Moving them to production needs planned engineering, not a rename.",
        "<strong>Running a proof of concept with no success criteria.</strong> Without them, every result looks encouraging and nothing is decided.",
        "<strong>Skipping the prototype.</strong> Going from a lab result straight to a rollout is where real-world conditions cause the most expensive surprises.",
      ),
      `<h2>A simple way to choose</h2>`,
      `<p>Ask what you are least sure about. If it is whether the technology can work, start with a proof of concept. If it is whether it works in your conditions, build a prototype. If it is whether customers want it, build an MVP. Many projects need all three in that order, each one a short stage with a clear decision at the end.</p>`,
      `<p>Moving from a successful prototype to a dependable system is its own discipline, covered in our <a href="/research-development/research-to-production-engineering">research-to-production engineering</a> service. For the bigger picture, read our guide to <a href="/blog/technology-readiness-levels-trl-explained">technology readiness levels</a>, or <a href="/contact">tell us what you are unsure about</a>.</p>`,
    ],
  },

  /* ── R&D 3: research to production ──────────────────────────────── */
  {
    title: "From Research Code to Production: Why Promising Prototypes Stall",
    slug: "research-code-to-production",
    excerpt:
      "Most AI and deep tech prototypes never reach production. The reasons are rarely the model. Here are the engineering gaps that stop them, and how to close each one.",
    category: "Research & Development",
    tags: ["research to production", "MLOps", "prototype", "AI engineering", "R&D"],
    author,
    coverImage: {
      url: img("/blog/research-code-to-production.webp"),
      alt: "Scattered experimental data points flowing through a pipeline of stages into a production server rack",
    },
    seo: {
      metaTitle: "From Research Code to Production Systems",
      metaDescription:
        "Why promising AI and deep tech prototypes stall before production, and the engineering steps that turn research code into reliable, maintainable systems.",
      focusKeyword: "research to production",
      keywords: ["prototype to production", "MLOps", "productionising machine learning", "research engineering"],
    },
    content: [
      `<p>A model hits its target on the test set. The demo impresses everyone. Six months later it is still not in production. This pattern is common enough to have its own name in industry, and the cause is rarely the algorithm. Research code is written to answer a question quickly; production software is written to run correctly every day for years. Closing that gap is a distinct piece of engineering work, and planning for it early is the difference between a prototype and a product.</p>`,
      `<h2>What research code is optimised for</h2>`,
      `<p>Research code is not bad code. It is code optimised for a different goal: exploring ideas fast. That leads to predictable traits:</p>`,
      ul(
        "Notebooks with steps run by hand, in an order only the author knows.",
        "Data loaded from local files that were cleaned once, manually.",
        "Hard-coded paths, parameters and thresholds.",
        "No tests, because the result was checked by looking at it.",
        "Dependencies installed ad hoc, with versions nobody recorded.",
      ),
      `<p>None of this matters while the question is \"does it work?\". All of it matters once the question becomes \"can we rely on it?\".</p>`,
      `<h2>The six gaps between a prototype and production</h2>`,
      table(
        ["Gap", "What goes wrong", "What closes it"],
        [
          ["Reproducibility", "Results cannot be recreated, so nobody can safely change anything.", "Version control for code, data and models; pinned environments; scripted pipelines."],
          ["Data", "Live data differs from the curated research dataset.", "Validation of incoming data, monitoring for drift, a plan for new labels."],
          ["Performance", "It is too slow or too expensive at real volumes, or on the target hardware.", "Profiling, optimisation, model compression, the right compute (cloud or edge)."],
          ["Integration", "It does not fit into the systems people use.", "APIs, connectors to existing systems, clear inputs and outputs."],
          ["Reliability", "Edge cases and failures are handled by nobody.", "Tests, error handling, fallbacks, alerting and on-call ownership."],
          ["Ownership", "The researcher who built it moves on.", "Documentation, handover and a team that understands the system."],
        ],
      ),
      `<h2>Close the gaps in order</h2>`,
      `<p>Not every gap needs closing at once. A practical sequence is:</p>`,
      ol(
        "<strong>Make it reproducible.</strong> Turn the notebook into a scripted pipeline that anyone can run and that produces the same result.",
        "<strong>Test it on live data.</strong> Run it in shadow mode alongside the current process and compare outputs before anyone relies on it.",
        "<strong>Make it fast and cheap enough.</strong> Optimise only once you know the real volumes and latency needs.",
        "<strong>Integrate it.</strong> Put results where people already work, through APIs and existing tools, rather than a separate dashboard nobody opens.",
        "<strong>Operate it.</strong> Add monitoring for both system health and model quality, with alerts and a clear owner.",
      ),
      callout(
        "info",
        "<strong>Shadow mode is underrated.</strong> Running a new model in parallel with the existing process, without acting on its output, is the cheapest way to find out how it behaves on real data before it can cause harm.",
      ),
      `<h2>Monitoring a model is different from monitoring software</h2>`,
      `<p>Traditional software either works or throws an error. A model can keep running while silently getting worse, because the world it sees has changed: new products, new suppliers, a moved camera, a new season. Production systems therefore watch the inputs (are they still like the training data?) and the outputs (are prediction distributions and confidence stable?), and compare predictions with real outcomes whenever those become available.</p>`,
      `<h2>Plan for production from the first prototype</h2>`,
      `<p>The cheapest time to think about production is before the prototype is built. That does not mean writing production code for an experiment. It means recording the data and environment used, agreeing how success will be measured on live data, and knowing which systems the result will eventually need to connect to.</p>`,
      `<p>LushWare's <a href="/research-development/research-to-production-engineering">research-to-production engineering</a> service turns prototypes, papers and lab code into tested, monitored systems running in the cloud, on edge devices or on-premises. It applies to work done by us or by your own research team. Read about <a href="/blog/proof-of-concept-vs-prototype-vs-mvp">proof of concept, prototype and MVP</a>, see all our <a href="/research-development">R&amp;D services</a>, or <a href="/contact">tell us about the prototype you want to ship</a>.</p>`,
    ],
  },

  /* ── Industrial HVAC & MEP ──────────────────────────────────────── */
  {
    title: "Condition-Based Maintenance for Industrial HVAC and Plant Utilities",
    slug: "condition-based-maintenance-industrial-hvac",
    excerpt:
      "How to move chillers, compressors, AHUs and pumps from calendar maintenance to condition-based maintenance, step by step, starting with the assets that matter most.",
    category: "Industrial HVAC & MEP",
    tags: ["condition-based maintenance", "industrial HVAC", "plant utilities", "chillers", "maintenance strategy"],
    author: { name: "LushWare Team", role: "Industrial Software" },
    coverImage: {
      url: img("/blog/condition-based-maintenance-industrial-hvac.webp"),
      alt: "Isometric plant room with chillers, an air handling unit, a cooling tower and pumps, each with a live sensor",
    },
    seo: {
      metaTitle: "Condition-Based Maintenance for Industrial HVAC",
      metaDescription:
        "A practical guide to condition-based maintenance for industrial HVAC and utilities: criticality, what to measure, alert rules and connecting to work orders.",
      focusKeyword: "condition-based maintenance",
      keywords: ["CBM", "industrial HVAC maintenance", "chiller maintenance", "plant utilities monitoring"],
    },
    content: [
      `<p>In an industrial site, HVAC and utilities are production equipment. Process cooling keeps products and machines within temperature limits; compressed air drives tools and actuators; cleanroom air handling keeps a GMP space in specification. When one of these fails, production stops. Yet many sites still maintain them on a fixed calendar, servicing healthy equipment on schedule while failures develop unnoticed between visits. Condition-based maintenance (CBM) changes the trigger from the calendar to the condition of the asset.</p>`,
      `<h2>Calendar, condition-based and predictive maintenance</h2>`,
      table(
        ["Strategy", "Trigger", "Strength", "Weakness"],
        [
          ["Calendar (preventive)", "A fixed interval", "Simple to plan", "Over-services healthy assets, misses failures between visits"],
          ["Condition-based", "A measured condition crosses a limit or trend", "Work is done when needed", "Needs sensors and agreed limits"],
          ["Predictive", "A model forecasts failure ahead of time", "Longest warning", "Needs condition history and models"],
        ],
      ),
      `<p>CBM is usually the right next step after calendar maintenance. It needs less data than predictive maintenance, delivers value quickly and builds the condition history that predictive models need later.</p>`,
      `<h2>Step 1: rank assets by criticality</h2>`,
      `<p>Not every asset deserves sensors. Start by ranking each chiller, compressor, AHU, boiler and pump by what happens when it fails: impact on production, product quality, safety, energy and repair cost, and whether redundancy exists. The top of the list (often a few critical utilities without standby) is where CBM pays back first.</p>`,
      `<h2>Step 2: choose what to measure</h2>`,
      table(
        ["Asset", "Useful condition signals"],
        [
          ["Chillers", "Approach temperatures, refrigerant pressures, compressor current, run hours, efficiency"],
          ["Compressors", "Discharge temperature, pressure, vibration, current, load/unload cycles"],
          ["Pumps and fans", "Vibration, bearing temperature, motor current, flow or differential pressure"],
          ["AHUs and cleanroom HVAC", "Filter differential pressure, supply temperature and humidity, fan speed, room pressure"],
          ["Cooling towers", "Approach temperature, fan vibration, water quality readings"],
        ],
      ),
      `<p>Much of this data may already exist in the BMS, SCADA or PLCs. Where it does not, retrofit sensors and an edge gateway can bring an asset online without changing its controls.</p>`,
      figure({
        src: img("/Industry/industrial-hvac-mep.webp"),
        alt: "Isometric plant room with chillers, an AHU, a cooling tower, pumps and piping, with sensors feeding a live dashboard",
        caption: "Start with the few utilities whose failure would stop production.",
      }),
      `<h2>Step 3: set limits and trends, not just alarms</h2>`,
      `<p>Control-system alarms usually fire when something has already gone wrong. CBM looks earlier, at trends: a filter pressure rising week by week, a chiller approach temperature drifting up, a pump's vibration slowly increasing. Useful rules combine:</p>`,
      ul(
        "<strong>Absolute limits</strong> from manufacturer data or standards.",
        "<strong>Rate-of-change rules</strong> that catch fast deterioration.",
        "<strong>Baselines per operating mode</strong>, because a chiller at 30% load behaves differently from one at 90%.",
      ),
      callout("success", "<strong>Tune alerts with the engineers who will receive them.</strong> Too many alerts and they are ignored; too few and failures are missed. Review every alert in the first weeks and adjust."),
      `<h2>Step 4: connect conditions to work orders</h2>`,
      `<p>An alert that nobody acts on has no value. Each condition rule should raise a work order in the maintenance system, with the asset, the readings and the trend attached, prioritised by the asset's criticality. Over time, the calendar interval for that asset can be extended because its condition is being watched.</p>`,
      `<h2>Step 5: review and extend</h2>`,
      `<p>After a few months, compare the work done with what was found: were the alerts right, were failures caught, which calendar tasks can be stretched? Then extend CBM to the next tier of assets. Once condition history builds up, <a href="/solutions/predictive-maintenance">predictive maintenance</a> models can forecast failures further ahead.</p>`,
      `<p>LushWare builds <a href="/industries/industrial-hvac-mep">industrial HVAC &amp; MEP software</a> for critical plant and utilities, from monitoring and condition-based maintenance to energy analytics and shutdown planning, and <a href="/solutions/hvac-mep-maintenance-management">maintenance management software</a> that turns conditions into work orders. <a href="/contact">Start with one plant room</a>.</p>`,
    ],
  },

  /* ── Construction ───────────────────────────────────────────────── */
  {
    title: "Construction Job Costing: How to Know Cost at Completion Every Week",
    slug: "construction-job-costing-cost-at-completion",
    excerpt:
      "Why month-end cost reports arrive too late, and how to set up job costing that forecasts cost at completion every week, from cost codes to committed costs and variations.",
    category: "Construction",
    tags: ["construction job costing", "cost at completion", "construction management", "variations", "contractors"],
    author: { name: "LushWare Team", role: "Construction Software" },
    coverImage: {
      url: img("/blog/construction-job-costing-cost-at-completion.webp"),
      alt: "Isometric building frame under construction with a tower crane and a progress panel",
    },
    seo: {
      metaTitle: "Construction Job Costing and Cost at Completion",
      metaDescription:
        "How contractors set up job costing that forecasts cost at completion weekly: cost codes, commitments, actuals, variations and the reports that matter.",
      focusKeyword: "construction job costing",
      keywords: ["cost at completion", "construction cost control", "committed cost", "construction variations"],
    },
    content: [
      `<p>Most contractors know what a job has cost so far. Far fewer know what it will cost when it finishes. The difference matters: by the time actual costs show a job is in trouble, the money is usually already spent. Good construction job costing looks forward, forecasting cost at completion every week from budgets, commitments, actuals and changes. This guide explains how to set it up.</p>`,
      `<h2>The four numbers every job needs</h2>`,
      table(
        ["Number", "What it is", "Why it matters"],
        [
          ["Budget", "The cost plan by cost code, plus approved changes", "The baseline everything is compared against"],
          ["Committed cost", "Orders and subcontracts placed but not yet invoiced", "Shows money already promised, long before invoices arrive"],
          ["Actual cost", "Invoices, labour and plant booked to the job", "What has been spent so far"],
          ["Cost to complete", "The forecast of remaining cost per cost code", "Turns history into a forecast"],
        ],
      ),
      `<p>Cost at completion is actual cost plus cost to complete. Compared with the budget, it gives the projected margin for every job, every week.</p>`,
      `<h2>Step 1: a cost code structure people will use</h2>`,
      `<p>Cost codes are the backbone of job costing. Too few and you cannot see where money goes; too many and nobody codes accurately. A practical structure follows how work is bought and managed (by trade package or work section) and stays the same across jobs so they can be compared.</p>`,
      `<h2>Step 2: record commitments when they are made</h2>`,
      `<p>The biggest blind spot in most cost reports is committed cost. A subcontract signed today may not be invoiced for months. If it only appears when the invoice arrives, the report is months out of date. Record every order and subcontract against its cost code when it is placed.</p>`,
      `<h2>Step 3: capture variations on site, the day they happen</h2>`,
      `<p>Variations are where margin is won or lost. Changes agreed verbally on site and never recorded are both unbilled revenue and uncontrolled cost. Every change should be logged with photos and a description on the day, priced, approved through a clear workflow and reflected in both the budget and the next payment claim.</p>`,
      callout("success", "<strong>Make capture easier than not capturing.</strong> If logging a variation takes a minute on a phone, site teams will do it. If it means a form back at the office, they will not."),
      `<h2>Step 4: forecast cost to complete weekly</h2>`,
      `<p>Each week, the person responsible for each job reviews cost to complete per cost code: what is left to buy, what labour and plant are still needed, and what risks remain. Software can propose a forecast from progress and trends, but the judgement of the project team is what makes it reliable.</p>`,
      figure({
        src: img("/Industry/construction.webp"),
        alt: "Isometric building frame under construction with a tower crane and a progress panel",
        caption: "Progress on site and cost in the office need to be measured against the same plan.",
      }),
      `<h2>Step 5: report what needs action</h2>`,
      ul(
        "Projected margin per job, compared with last week.",
        "Cost codes where cost at completion exceeds budget.",
        "Unapproved and unbilled variations.",
        "Commitments without a matching budget.",
      ),
      `<p>A short weekly report that highlights changes is more useful than a long monthly one that nobody reads in time.</p>`,
      `<h2>Common pitfalls</h2>`,
      ol(
        "Booking costs to a general code because the right code is unclear.",
        "Recording commitments only when invoices arrive.",
        "Forecasting cost to complete as budget minus actual, which hides overruns.",
        "Keeping variations in a separate spreadsheet that never reaches finance.",
      ),
      `<p>LushWare builds <a href="/industries/construction">construction management software</a> around the way contractors already work: job costing by your cost codes, variations captured on site, daily diaries, subcontractor management, payment claims and handover. Delivered as <a href="/custom-software-development">custom software</a> with <a href="/solutions/mobile-apps">mobile apps</a> for the site team. <a href="/contact">Show us how you run a job today</a>.</p>`,
    ],
  },

  /* ── Growing businesses ─────────────────────────────────────────── */
  {
    title: "7 Signs Your Business Has Outgrown Spreadsheets, and What to Do Next",
    slug: "business-outgrown-spreadsheets",
    excerpt:
      "Spreadsheets are a great start and a poor operating system. The signs that your business has outgrown them, and a step-by-step way to move to a proper system without disruption.",
    category: "Growing Businesses",
    tags: ["small business software", "spreadsheets", "business systems", "SMB", "automation"],
    author: { name: "LushWare Team", role: "Business Software" },
    coverImage: {
      url: img("/blog/business-outgrown-spreadsheets.webp"),
      alt: "A grid of spreadsheet cells turning into a connected dashboard with charts",
    },
    seo: {
      metaTitle: "7 Signs Your Business Has Outgrown Spreadsheets",
      metaDescription:
        "The signs a growing business has outgrown spreadsheets, what it costs to stay, and a step-by-step way to move to a proper business system.",
      focusKeyword: "outgrown spreadsheets",
      keywords: ["business software for SMB", "replace spreadsheets", "small business systems", "business management system"],
    },
    content: [
      `<p>Almost every business starts on spreadsheets, and for good reason: they are flexible, familiar and free. The problem is not spreadsheets themselves. It is what happens when a growing business keeps running on them long after the business has changed: more customers, more staff, more orders and more places where the same information has to be typed. Here are the signs that point to a change, and how to make it without disrupting the business.</p>`,
      `<h2>The seven signs</h2>`,
      ol(
        "<strong>The same information is typed in several places.</strong> An order goes into a sheet, then the accounting package, then a delivery list. Each copy is a chance for an error.",
        "<strong>One person understands the key spreadsheet.</strong> When they are away, nobody can safely change it.",
        "<strong>Versions multiply.</strong> \"Orders_final_v3_updated.xlsx\" exists, and people are not sure which one is current.",
        "<strong>Customers wait for answers you should have instantly.</strong> Order status, stock or availability takes a phone call to find out.",
        "<strong>Follow-ups depend on memory.</strong> Quotes, renewals and enquiries slip because no system reminds anyone.",
        "<strong>Month-end figures take days.</strong> Sales, cash and workload are assembled by hand.",
        "<strong>Growth makes it worse, not better.</strong> Each new customer or employee adds work instead of value.",
      ),
      `<p>If two or three of these apply, the cost of staying on spreadsheets is probably already higher than it looks: in staff time, errors, missed sales and decisions made on old numbers.</p>`,
      `<h2>What to move first</h2>`,
      `<p>You do not need to replace everything at once. Start with the process that costs the most, which is usually one of these:</p>`,
      table(
        ["If the pain is…", "Start with…"],
        [
          ["Missed enquiries and slow follow-ups", "A CRM that captures every lead and schedules follow-ups"],
          ["Order errors and re-keying", "An order and customer system connected to accounting"],
          ["Not knowing stock or job status", "Inventory or job tracking with live status"],
          ["Customers calling for updates", "A customer portal or automatic notifications"],
          ["Repetitive questions", "An AI agent that answers common questions from your own content"],
        ],
      ),
      `<h2>Off-the-shelf, custom, or both?</h2>`,
      `<p>Standard jobs such as accounting or email are well served by off-the-shelf tools. The processes that make your business different are where generic tools force workarounds, and where a system built around your workflow pays off. Often the best answer is both: keep the tools that work and connect them to a custom system that covers the rest. Our guide to <a href="/blog/custom-software-vs-off-the-shelf">custom software vs off-the-shelf</a> goes into this decision in more detail.</p>`,
      `<h2>How to move without disruption</h2>`,
      ol(
        "Map how the process works today, including the workarounds people rely on.",
        "Clean the data you will move: customers, products, open orders.",
        "Build the first part and run it alongside the spreadsheet for a short time.",
        "Switch over once the team trusts the new system, then retire the spreadsheet.",
        "Move to the next process, using what you learned.",
      ),
      callout("success", "<strong>Involve the people who use the spreadsheet most.</strong> They know the exceptions and shortcuts that a new system must handle, and their support decides whether it is adopted."),
      `<h2>Where AI fits for a growing business</h2>`,
      `<p>Once customer and order data live in one system, AI becomes practical: answering common customer questions, qualifying enquiries, drafting replies and quotes, and reminding staff to follow up. It works best on clean, connected data, which is another reason to fix the foundations first.</p>`,
      `<p>LushWare builds <a href="/industries/growing-businesses">business software for growing businesses</a>: one system for customers, orders, stock and jobs, with <a href="/solutions/ai-crm-optimization">CRM and follow-ups</a>, <a href="/solutions/ai-agents">AI agents</a> and <a href="/solutions/mobile-apps">apps</a> for your team and customers. <a href="/contact">Tell us which spreadsheet worries you most</a>.</p>`,
    ],
  },
];
