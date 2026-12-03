import IndustryLanding, { type LandingContent } from "@/components/IndustryLanding";
import SolutionBlueprint from "@/components/SolutionBlueprint";
import { momOutline } from "@/data/outlines/industrial";

const content: LandingContent = {
  eyebrow: "Manufacturing Operations Management",
  title: { lead: "Manufacturing Operations", highlight: "Management Software", tail: "from Plan to Shop Floor." },
  intro:
    "Scheduling, work orders, live OEE and downtime, quality and traceability in one system between your ERP and your machines, so the plan always matches what really happens on the floor.",
  tags: ["Production Scheduling", "Shop-Floor Execution", "OEE & Downtime", "Quality & Traceability", "Machine Connectivity"],
  image: { src: "/hero4/iot2.jpg", alt: "Engineer connecting machines to manufacturing operations management software" },
  capabilities: {
    heading: "One system between",
    highlight: "the ERP and the machine.",
    intro:
      "Planning, execution, performance and quality share the same live production data, and results flow back to the ERP as they happen.",
    items: [
      {
        title: "Production Planning & Scheduling",
        desc: "A plan that survives the first breakdown.",
        points: ["Finite-capacity scheduling", "Changeover and sequence optimisation", "Material availability checks", "Re-planning when conditions change"],
      },
      {
        title: "Work Orders & Shop-Floor Execution",
        desc: "The right job, instructions and targets at every workstation.",
        points: ["Work order release and tracking", "Digital work instructions", "Operator screens and andon boards", "Labour and material booking"],
      },
      {
        title: "OEE & Downtime",
        desc: "Automatic OEE from the machine itself.",
        points: ["Real-time availability, performance and quality", "Six big losses classified", "Operator reason codes on tablets", "Shift reports at handover"],
      },
      {
        title: "Quality & Traceability",
        desc: "Every batch traceable, every check recorded.",
        points: ["In-process inspections and SPC", "Automatic holds out of limits", "Batch and serial genealogy", "Vision inspection integration"],
      },
      {
        title: "Machine Connectivity",
        desc: "New and legacy equipment measured the same way.",
        points: ["PLC data over OPC UA, Modbus and MQTT", "Retrofit sensors for legacy machines", "Edge gateways with offline buffering", "Cloud or on-premise hosting"],
      },
      {
        title: "ERP Integration & Analytics",
        desc: "Decisions on facts, and an ERP that is always up to date.",
        points: ["Orders in, completions and consumption out", "Plant and multi-site dashboards", "Bottleneck and loss analysis", "AI recommendations on recurring losses"],
      },
    ],
  },
  afterCapabilities: <SolutionBlueprint solution="mom" className="block max-w-7xl mx-auto px-6 mb-20 md:mb-28" />,
  outline: momOutline,
};

export default function ManufacturingOperations() {
  return <IndustryLanding content={content} />;
}
