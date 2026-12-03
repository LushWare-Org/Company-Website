import IndustryServiceMap from "@/components/IndustryServiceMap";
import IndustryLanding, { type LandingContent } from "@/components/IndustryLanding";
import { industrialMepOutline } from "@/data/outlines/industrialMep";

const content: LandingContent = {
  eyebrow: "Industrial HVAC & MEP",
  title: { lead: "Industrial HVAC & MEP", highlight: "Software", tail: "for Critical Plant & Utilities." },
  intro:
    "Monitoring, condition-based maintenance, energy analytics and shutdown planning for the utilities an industrial site depends on: process cooling, compressed air, cleanroom HVAC, steam and power distribution.",
  tags: ["Critical Utility Monitoring", "Condition-Based Maintenance", "Energy Analytics", "Environmental Records", "Shutdown Planning"],
  image: {
    src: "/Industry/industrial-hvac-mep.webp",
    alt: "Isometric plant room with chillers, an air handling unit, a cooling tower, pumps and piping connected to live monitoring",
  },
  capabilities: {
    heading: "Utilities that keep",
    highlight: "production running.",
    intro:
      "One platform connects plant data, maintenance and energy, so engineers see problems early and fix the right asset first.",
    items: [
      {
        title: "Critical Utility Monitoring",
        desc: "Live condition of the plant that production depends on.",
        points: ["Chillers, cooling towers and AHUs", "Compressors, boilers and pumps", "Alarms routed to the on-call engineer", "Impact shown per line, room or process"],
      },
      {
        title: "Condition-Based Maintenance",
        desc: "Service equipment when it needs it, not when the calendar says.",
        points: ["Runtime, vibration and temperature triggers", "Efficiency trend alerts", "Criticality-ranked work orders", "Predictive models on critical assets"],
      },
      {
        title: "Energy & Efficiency Analytics",
        desc: "Find the plant items that waste energy, ranked by cost.",
        points: ["Efficiency per chiller and compressor", "Specific energy per line or product", "Setpoint and sequencing recommendations", "Savings measured after every change"],
      },
      {
        title: "Environmental Records",
        desc: "Complete, searchable records for cleanrooms, data halls and cold rooms.",
        points: ["Temperature, humidity and pressure logging", "Limits and deviation workflows", "Calibration tracking", "Audit-ready history per room"],
      },
      {
        title: "Shutdowns & Permits",
        desc: "Planned shutdowns run to a plan, not a spreadsheet.",
        points: ["Scope, crews and day-by-day schedule", "Permit to work and isolations", "Contractor coordination", "Punch lists and close-out"],
      },
      {
        title: "Assets, Spares & Integration",
        desc: "One asset record connected to the systems you already run.",
        points: ["Asset register with criticality", "Critical spares and history", "BMS, SCADA and PLC data", "Maintenance system and ERP sync"],
      },
    ],
  },
  marketRelated: {
    text: "Maintaining offices, malls or hospitals under AMC and PPM contracts?",
    links: [{ label: "Commercial HVAC & MEP software", to: "/industries/commercial-hvac-mep" }],
  },
  afterCapabilities: <IndustryServiceMap industry="industrialMep" className="block max-w-7xl mx-auto px-6 mb-20 md:mb-28" />,
  outline: industrialMepOutline,
};

export default function IndustrialMEP() {
  return <IndustryLanding content={content} />;
}
