import IndustryLanding, { type LandingContent } from "@/components/IndustryLanding";
import SolutionBlueprint from "@/components/SolutionBlueprint";
import { maintenanceOutline } from "@/data/outlines/maintenance";

const content: LandingContent = {
  eyebrow: "HVAC / MEP Maintenance Management",
  title: { lead: "HVAC / MEP", highlight: "Maintenance Management", tail: "Software for Assets, PPM & SLAs." },
  intro:
    "Asset registers, planned preventive maintenance, reactive tickets under SLA, mobile job cards and client reporting in one system for teams that maintain building services.",
  tags: ["Asset Register", "PPM Scheduling", "SLA Tickets", "Mobile Job Cards", "Condition-Based Maintenance"],
  image: { src: "/Industry/havc.jpg", alt: "HVAC maintenance tools and gauges used for planned preventive maintenance" },
  capabilities: {
    heading: "Every asset, visit and SLA",
    highlight: "in one system.",
    intro:
      "Planned and reactive work share one asset record, so technicians, managers and clients always see the same history.",
    items: [
      {
        title: "Asset Register",
        desc: "Know exactly what you maintain, and where.",
        points: ["Assets by site, floor and system", "QR tags and documents per asset", "Warranty and specification data", "Criticality ranking"],
      },
      {
        title: "PPM Scheduling",
        desc: "Planned maintenance that plans itself.",
        points: ["Calendars from contract and asset class", "Automatic assignment to technicians", "Missed-visit alerts", "Statutory and specialist tasks"],
      },
      {
        title: "Reactive Tickets & SLAs",
        desc: "Every request owned from the first minute.",
        points: ["Portal, email, phone and BMS requests", "Priority-based response timers", "Escalation before breach", "Penalty and performance tracking"],
      },
      {
        title: "Mobile Job Cards",
        desc: "Evidence captured where the work is done.",
        points: ["Checklists and readings", "Photos and client sign-off", "Works offline", "Parts used per job"],
      },
      {
        title: "Condition-Based Maintenance",
        desc: "Service equipment when it needs it.",
        points: ["Runtime and reading triggers", "BMS data connections", "Trend alerts", "Predictive models on critical plant"],
      },
      {
        title: "Client Portal & Reports",
        desc: "Performance your clients can see.",
        points: ["Live tickets and PPM status", "Monthly reports generated automatically", "Cost per site and asset", "Multi-site dashboards"],
      },
    ],
  },
  marketRelated: {
    text: "Running a service business that books, dispatches and invoices jobs for many customers?",
    links: [{ label: "HVAC / MEP field service management software", to: "/solutions/hvac-mep-service-software" }],
  },
  afterCapabilities: <SolutionBlueprint solution="maintenance" className="block max-w-7xl mx-auto px-6 mb-20 md:mb-28" />,
  outline: maintenanceOutline,
};

export default function MaintenanceManagement() {
  return <IndustryLanding content={content} />;
}
