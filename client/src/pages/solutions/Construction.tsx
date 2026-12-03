import IndustryServiceMap from "@/components/IndustryServiceMap";
import IndustryLanding, { type LandingContent } from "@/components/IndustryLanding";
import { constructionOutline } from "@/data/outlines/construction";

const content: LandingContent = {
  eyebrow: "Construction",
  title: { lead: "Construction Management", highlight: "Software", tail: "from Budget to Handover." },
  intro:
    "Job costing, variations, daily site records, drawings, subcontractors, payment claims and handover in one system for general contractors, specialist subcontractors and developers.",
  tags: ["Job Costing", "Variations & Change Orders", "Daily Site Diary", "Subcontractor Management", "Snags & Handover"],
  image: {
    src: "/Industry/construction.webp",
    alt: "Isometric building frame under construction with a tower crane, a planned-height outline and a progress panel",
  },
  capabilities: {
    heading: "Every project, cost and change",
    highlight: "in one place.",
    intro:
      "Site and office share the same budgets, drawings and records, so problems surface while there is still time to act.",
    items: [
      {
        title: "Job Costing & Forecasts",
        desc: "Know where every job is heading, every week.",
        points: ["Budgets by cost code", "Commitments and actual costs", "Forecast cost at completion", "Multi-project dashboards"],
      },
      {
        title: "Variations & Payment Claims",
        desc: "Every agreed change becomes revenue.",
        points: ["Variations logged on site with photos", "Pricing and approval workflow", "Claims from measured progress", "Retention tracking"],
      },
      {
        title: "Site Diary & Mobile App",
        desc: "Records captured where the work happens, online or offline.",
        points: ["Labour, plant and deliveries", "Weather and delays", "Progress photos", "Safety inspections and toolbox talks"],
      },
      {
        title: "Drawings & RFIs",
        desc: "Everyone builds from the current revision.",
        points: ["Revision control on every device", "RFIs from question to answer", "Markups and comments", "Model and document viewer"],
      },
      {
        title: "Subcontractors",
        desc: "A shared view of every trade on the job.",
        points: ["Scopes and packages", "Progress and blockers", "Compliance documents", "Subcontractor claims"],
      },
      {
        title: "Snags & Handover",
        desc: "Handover packs built as the work is finished.",
        points: ["Snags pinned to drawings", "Owners and due dates", "Test certificates and manuals", "Handover pack generation"],
      },
    ],
  },
  marketRelated: {
    text: "Delivering building services packages or maintenance contracts?",
    links: [
      { label: "Commercial HVAC & MEP software", to: "/industries/commercial-hvac-mep" },
      { label: "Industrial HVAC & MEP software", to: "/industries/industrial-hvac-mep" },
    ],
  },
  afterCapabilities: <IndustryServiceMap industry="construction" className="block max-w-7xl mx-auto px-6 mb-20 md:mb-28" />,
  outline: constructionOutline,
};

export default function Construction() {
  return <IndustryLanding content={content} />;
}
