import IndustryLanding, { Badge, Check, type LandingContent } from "@/components/IndustryLanding";
import { aiCrmOutline } from "@/data/outlines/crm";

const crms = [
  { name: "Salesforce", desc: "Sales Cloud and Service Cloud workflows, Flows and reporting." },
  { name: "HubSpot", desc: "Sales Hub pipelines, sequences, workflows and marketing data." },
  { name: "Zoho CRM", desc: "Blueprints, workflows and the wider Zoho One stack." },
  { name: "Pipedrive", desc: "Deal pipelines, activities and automations for small sales teams." },
];

const audiences = [
  { name: "Real Estate Agents", desc: "Instant replies to portal inquiries, buyer–listing matching and follow-ups after every viewing." },
  { name: "Insurance Policy Agents", desc: "Renewal reminders, lapse prediction and cross-selling additional cover." },
  { name: "Automotive Dealers & Detailers", desc: "Test-drive and service booking, service reminders and repeat-visit offers." },
  { name: "Marketing & Advertising Agencies", desc: "New-business qualification, retainer forecasting and at-risk client alerts." },
  { name: "Travel Agencies", desc: "Fast trip-inquiry replies, personalised quotations and repeat-traveller campaigns." },
];

const processSteps = [
  { title: "CRM Business Audit", desc: "We examine your existing CRM, workflows, customer data, sales process and operational bottlenecks." },
  { title: "CRM Integration & Optimization", desc: "We connect your CRM to WhatsApp, email, your website, payment systems, internal databases and other business tools." },
  { title: "AI & Agentic Module Implementation", desc: "We develop and deploy intelligent agents that automate revenue-generating and operational workflows." },
  { title: "Business Intelligence & Analytics", desc: "We implement predictive analytics, sales forecasting, customer intelligence and financial performance dashboards." },
  { title: "Continuous CRM Optimization", desc: "We monitor performance, improve the AI agents, optimize workflows and introduce new automation opportunities." },
];

const comparison = {
  modules: ["Revenue Growth", "Customer Retention", "Operational Efficiency"],
  rows: [
    { label: "Primary focus", values: ["Acquiring customers", "Keeping customers", "Optimizing operations"] },
    { label: "Main users", values: ["Sales teams", "Sales & relationship teams", "Management & operations"] },
    { label: "Main benefit", values: ["More revenue", "Protected revenue", "Cost reduction"] },
    { label: "AI capabilities", values: ["Lead and sales intelligence", "Customer behaviour intelligence", "Workflow and operational intelligence"] },
    { label: "Automation", values: ["Lead conversion", "Retention and renewals", "Administrative processes"] },
  ],
};

const phases = [
  {
    title: "Revenue Growth",
    items: ["Intelligent Lead Scoring", "Automated Lead Qualification", "AI Inquiry Handling", "Automated Follow-ups", "Sales Pipeline Intelligence"],
  },
  {
    title: "Customer Retention",
    items: ["Customer 360° Profile", "Customer Segmentation", "Churn Prediction", "Automated Retention Campaigns", "Upselling Recommendations"],
  },
  {
    title: "Operational Efficiency",
    items: ["AI Customer Support", "Appointment Scheduling", "Workflow Automation", "CRM Data Cleaning", "Business Performance Dashboard"],
  },
];

const SectionHeading = ({ badge, lead, highlight, intro }: { badge: string; lead: string; highlight: string; intro?: string }) => (
  <div className="max-w-4xl mx-auto text-center mb-12">
    <Badge>{badge}</Badge>
    <h2 className="il-serif text-4xl md:text-5xl font-normal text-slate-900 tracking-tight leading-tight mb-5">
      {lead} <span className="text-emerald-600">{highlight}</span>
    </h2>
    {intro && <p className="text-lg text-slate-500 leading-relaxed">{intro}</p>}
  </div>
);

const beforeCapabilities = (
  <>
    {/* ── CRMS WE OPTIMIZE ─────────────────────── */}
    <div className="max-w-7xl mx-auto px-6 mb-20 md:mb-28">
      <SectionHeading
        badge="CRMs We Optimize"
        lead="Keep your CRM."
        highlight="Make it work harder."
        intro="No migration and no retraining. We optimize the platform your team already uses."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200">
        {crms.map((c) => (
          <div key={c.name} className="bg-white p-8">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">{c.name}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>

    {/* ── WHO IT'S FOR ─────────────────────────── */}
    <div className="max-w-7xl mx-auto px-6 mb-20 md:mb-28">
      <SectionHeading
        badge="Who It's For"
        lead="Built for businesses that"
        highlight="live on leads and relationships."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {audiences.map((a) => (
          <div key={a.name} className="p-6 border border-slate-200 hover:border-emerald-400 transition-colors duration-500">
            <h3 className="text-lg font-semibold text-slate-900 mb-2 leading-snug">{a.name}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{a.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </>
);

const afterCapabilities = (
  <>
    {/* ── MODULE COMPARISON ────────────────────── */}
    <div className="max-w-7xl mx-auto px-6 mb-20 md:mb-28">
      <SectionHeading badge="Compare the Modules" lead="Three modules," highlight="three ways to grow." />
      {/* Phones: one card per module. Tablet and up: the comparison table. */}
      <div className="md:hidden space-y-4">
        {comparison.modules.map((m, mi) => (
          <div key={m} className="border border-slate-200">
            <h3 className="px-5 py-4 bg-slate-50 font-semibold text-slate-900">{m}</h3>
            <dl>
              {comparison.rows.map((r) => (
                <div key={r.label} className="grid grid-cols-[7.5rem_1fr] gap-3 px-5 py-3 border-t border-slate-200 text-sm">
                  <dt className="font-semibold text-emerald-700">{r.label}</dt>
                  <dd className="text-slate-600">{r.values[mi]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <div className="hidden md:block overflow-x-auto border border-slate-200">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="bg-slate-50">
              <th scope="col" className="p-4 md:p-5 font-bold text-[11px] uppercase tracking-widest text-slate-500">Category</th>
              {comparison.modules.map((m) => (
                <th key={m} scope="col" className="p-4 md:p-5 font-semibold text-slate-900 text-base">{m}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((r) => (
              <tr key={r.label} className="border-t border-slate-200">
                <th scope="row" className="p-4 md:p-5 font-semibold text-emerald-700">{r.label}</th>
                {r.values.map((v, i) => (
                  <td key={i} className="p-4 md:p-5 text-slate-600">{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    {/* ── 5-STEP PROCESS ───────────────────────── */}
    <div className="max-w-7xl mx-auto px-6 mb-20 md:mb-28">
      <SectionHeading
        badge="Our Process"
        lead="AI-powered CRM optimization"
        highlight="in five steps."
        intro="From the first audit to continuous improvement, every step builds on the CRM you already have."
      />
      <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-slate-200 border border-slate-200">
        {processSteps.map((s, i) => (
          <li key={s.title} className="bg-white p-7">
            <span className="il-serif text-3xl italic text-emerald-600 block mb-4">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-lg font-semibold text-slate-900 mb-3 leading-snug">{s.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
          </li>
        ))}
      </ol>
    </div>

    {/* ── DEVELOPMENT PRIORITY ─────────────────── */}
    <div className="max-w-7xl mx-auto px-6 mb-20 md:mb-28">
      <SectionHeading
        badge="Development Priority"
        lead="Revenue first,"
        highlight="then retention, then efficiency."
        intro="We roll the modules out in the order that pays back fastest, so each phase funds the next."
      />
      <div className="grid md:grid-cols-3 gap-6">
        {phases.map((p, i) => (
          <div key={p.title} className="p-8 bg-[#FAFAFA] border border-slate-200">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">Phase {i + 1}</span>
            <h3 className="text-xl md:text-2xl font-semibold text-slate-900 tracking-tight mt-2 mb-5">{p.title}</h3>
            <ul className="space-y-2">
              {p.items.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700 text-sm leading-relaxed">
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </>
);

const content: LandingContent = {
  eyebrow: "AI-Powered CRM Optimization",
  title: { lead: "AI-Powered CRM Optimization", highlight: "& Business Automation" },
  intro:
    "Turn Salesforce, HubSpot, Zoho CRM or Pipedrive into a revenue engine. We connect your CRM to WhatsApp, email and payments, then add AI agents that qualify leads, follow up, prevent churn and run the busywork.",
  tags: ["Salesforce", "HubSpot", "Zoho CRM", "Pipedrive", "AI Agents"],
  image: { src: "/hero4/ai-crm-optimization.webp", alt: "Sales professional with a laptop surrounded by CRM contacts, a deal pipeline and sales growth analytics" },
  heroLayout: "centered",
  heroCta: "Book a CRM Audit",
  beforeCapabilities,
  capabilities: {
    badge: "AI & Agentic Modules",
    heading: "Three core modules,",
    highlight: "one smarter CRM.",
    intro: "Each module adds intelligent agents to your CRM. Start with one and add the others as results come in.",
    items: [
      {
        title: "Revenue Growth Intelligence",
        desc: "Convert more leads, increase sales and generate more revenue from existing customers.",
        points: [
          "Intelligent lead scoring & qualification",
          "AI sales recommendations",
          "Lost lead recovery and re-engagement campaigns",
          "Automated follow-ups",
          "AI-powered inquiry handling",
          "Automated personalised quotation generation",
          "Intelligent leads analytics",
          "Revenue forecasting from pipeline and history",
        ],
      },
      {
        title: "Customer Retention & Relationship Intelligence",
        desc: "Prevent customer loss, increase repeat purchases and maximise customer lifetime value.",
        points: [
          "Customer 360° profile, behaviour analysis and segmentation",
          "Churn prediction",
          "Customer lifetime value prediction",
          "Automated retention campaigns for at-risk customers",
          "Upselling & cross-selling recommendations",
          "Customer feedback & sentiment analysis",
        ],
      },
      {
        title: "Business Operations & Productivity Intelligence",
        desc: "Reduce operational costs, automate employee workflows and improve management efficiency.",
        points: [
          "AI customer support that answers from CRM data",
          "Meeting & conversation summaries with action items",
          "Automated payment reminders",
          "Business & employee performance analytics",
          "Workflow automation & appointment scheduling",
          "Smart task creation, assignment and prioritisation",
        ],
      },
    ],
  },
  afterCapabilities,
  outline: aiCrmOutline,
};

export default function AICRMOptimization() {
  return <IndustryLanding content={content} />;
}
