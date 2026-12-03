import { Link } from "react-router-dom";
import IndustryLanding, { type LandingContent } from "@/components/IndustryLanding";
import { customSoftwareOutline } from "@/data/outlines/smb";

// Software & Digital service 1 of 2: Complex Software Systems Development.
// Its sibling is Mobile Apps Development (/solutions/mobile-apps). The removed
// /solutions/bpm and /solutions/websites pages redirect here.

const mobileCrossLink = (
  <div className="max-w-7xl mx-auto px-6 mb-20 md:mb-28">
    <div className="grid md:grid-cols-[1fr_auto] gap-6 items-center border border-slate-200 p-8 md:p-10">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-700 mb-3">Also in Software &amp; Digital</p>
        <h2 className="il-serif text-3xl md:text-4xl text-slate-900 leading-tight mb-3">Need iOS and Android apps for your system?</h2>
        <p className="text-slate-500 leading-relaxed max-w-3xl">
          Our Mobile Apps Development service builds customer, staff and field apps in Flutter, React Native or native code, connected to the
          same APIs and backend we engineer for your platform.
        </p>
      </div>
      <Link
        to="/solutions/mobile-apps"
        className="justify-self-start md:justify-self-end px-8 py-4 bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-[0.18em] transition-colors"
      >
        Mobile Apps Development →
      </Link>
    </div>
  </div>
);

const content: LandingContent = {
  eyebrow: "Software & Digital",
  title: { lead: "Complex Software Systems", highlight: "Development" },
  intro:
    "Custom software development for systems that have to scale: enterprise platforms, SaaS products, real-time applications and the APIs that connect them, engineered by one team from database to user interface.",
  tags: ["Enterprise Software", "SaaS Platforms", "Distributed Systems", "APIs & Integration", "Cloud-Native"],
  image: { src: "/hero4/crmnew2.jpg", alt: "Complex business software dashboard for an enterprise platform" },
  heroLayout: "centered",
  heroCta: "Scope Your System",
  capabilities: {
    heading: "Engineered for",
    highlight: "scale and change.",
    intro:
      "Web platforms, backends, integrations and infrastructure, designed together so they keep performing as users, data and requirements grow.",
    items: [
      {
        title: "Complex Web Applications",
        desc: "Feature-rich platforms, portals and internal tools with demanding workflows and many user roles.",
        points: ["Complex web application development", "Role-based access and audit trails", "Custom business software around your process", "Admin consoles and reporting"],
      },
      {
        title: "Enterprise Software Systems",
        desc: "Core systems your organisation runs on, built to integrate and to last.",
        points: ["Enterprise software systems", "Legacy modernisation and data migration", "SSO, permissions and compliance controls", "High availability and backups"],
      },
      {
        title: "SaaS & Custom Platforms",
        desc: "Products you sell to your own customers, from MVP to multi-tenant scale.",
        points: ["Custom platforms and SaaS product development", "Multi-tenant architecture and billing", "Onboarding, analytics and feature flags", "Product roadmap support"],
      },
      {
        title: "Architecture & Backend",
        desc: "The foundations that keep a growing system fast and reliable.",
        points: ["Distributed and scalable software architectures", "Database architecture and backend engineering", "Full-stack application development", "Performance and load testing"],
      },
      {
        title: "Real-Time & Cloud-Native",
        desc: "Live data and elastic infrastructure for systems that cannot wait.",
        points: ["Real-time applications with WebSockets and event streams", "Cloud-native software solutions on AWS, Azure or GCP", "Containers, CI/CD and infrastructure as code", "Monitoring, alerting and autoscaling"],
      },
      {
        title: "APIs & System Integration",
        desc: "Connect the new system to everything it has to work with.",
        points: ["API development (REST, GraphQL, webhooks)", "System integration with ERP, CRM, payments and accounting", "Partner and public APIs", "Mobile-ready APIs for iOS and Android apps"],
      },
    ],
  },
  afterCapabilities: mobileCrossLink,
  outline: customSoftwareOutline,
};

export default function CustomSoftwareDevelopment() {
  return <IndustryLanding content={content} />;
}
