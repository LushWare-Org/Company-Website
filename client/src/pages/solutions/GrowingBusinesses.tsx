import IndustryServiceMap from "@/components/IndustryServiceMap";
import IndustryLanding, { type LandingContent } from "@/components/IndustryLanding";
import { growingBusinessesOutline } from "@/data/outlines/growingBusinesses";

const content: LandingContent = {
  eyebrow: "Growing Businesses (SMB)",
  title: { lead: "Business Software for", highlight: "Growing Businesses,", tail: "Built Around How You Work." },
  intro:
    "Customers, orders, stock, jobs and money in one system, with AI that answers customers and follows up, apps for your team and customers, and connections to the tools you already use.",
  tags: ["Business Management System", "CRM & Follow-ups", "Workflow Automation", "AI Agents", "Customer & Staff Apps"],
  image: {
    src: "/Industry/growing-businesses.webp",
    alt: "Isometric view of a small business connected to one system: a storefront, an office, a laptop dashboard, a phone app and customer messages",
  },
  capabilities: {
    heading: "One system for the",
    highlight: "whole business.",
    intro:
      "Every part shares the same customers, orders and figures, so the team stops re-typing and you see the business as it is today.",
    items: [
      {
        title: "Business Management System",
        desc: "Your process, in one place instead of ten spreadsheets.",
        points: ["Customers, orders and stock", "Jobs, projects and bookings", "Quotes and invoices", "Roles and permissions"],
      },
      {
        title: "CRM & Follow-ups",
        desc: "Every enquiry answered, every lead followed up.",
        points: ["Leads from web, email, phone and messaging", "Pipeline and reminders", "Quote and renewal follow-ups", "Customer history in one view"],
      },
      {
        title: "Workflow Automation",
        desc: "Routine steps that happen on their own.",
        points: ["Approvals and notifications", "Document and invoice generation", "Scheduled reminders", "Hand-offs between teams"],
      },
      {
        title: "AI Agents & Chatbots",
        desc: "Help for customers and staff, around the clock.",
        points: ["Answers from your own content", "Lead qualification and booking", "Drafted replies and quotes", "Handover to a person when needed"],
      },
      {
        title: "Customer & Staff Apps",
        desc: "Apps your customers and team actually use.",
        points: ["Online ordering and booking", "Customer portal and payments", "Staff apps for work on the move", "Notifications and updates"],
      },
      {
        title: "Dashboards & Integrations",
        desc: "Live figures, and no data typed twice.",
        points: ["Sales, cash, stock and workload", "Monthly reports on demand", "Accounting and payment connections", "Messaging and email connections"],
      },
    ],
  },
  afterCapabilities: <IndustryServiceMap industry="smb" className="block max-w-7xl mx-auto px-6 mb-20 md:mb-28" />,
  outline: growingBusinessesOutline,
};

export default function GrowingBusinesses() {
  return <IndustryLanding content={content} />;
}
