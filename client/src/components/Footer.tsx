import { Link } from "react-router-dom";
import {
  Facebook,
  Linkedin,
  ArrowUpRight,
  Globe,
  Instagram,
} from "lucide-react";
import { PAGE_LINKS, type PagePath } from "@/data/links";
import { MARKETS } from "@/data/markets";
import { DEEP_TECH_SERVICES } from "@/data/deepTech";
import { RD_SERVICES } from "@/data/rdServices";
import { openCookieSettings } from "@/lib/consent";

type FooterGroup = { label: string; regions: string; links: PagePath[] };

/** Footer link columns by target market (regions from src/data/markets.ts). */
const FOOTER_COLUMNS: FooterGroup[][] = [
  [
    { label: "Deep Tech", regions: "Worldwide", links: DEEP_TECH_SERVICES.map((s) => s.path) },
    { label: "Research & Development", regions: "Worldwide", links: RD_SERVICES.map((s) => s.path) },
  ],
  [
    {
      label: MARKETS.trades.label,
      regions: MARKETS.trades.shortRegions,
      links: ["/industries/field-service", "/solutions/hvac-mep-service-software"],
    },
  ],
  [
    { label: MARKETS.commercialMep.label, regions: MARKETS.commercialMep.shortRegions, links: ["/industries/commercial-hvac-mep"] },
    {
      label: MARKETS.tourism.label,
      regions: MARKETS.tourism.shortRegions,
      links: ["/industries/tourism-hospitality", "/solutions/travel-agency-software"],
    },
  ],
  [
    {
      label: MARKETS.industrial.label,
      regions: MARKETS.industrial.shortRegions,
      links: [
        "/industries/manufacturing",
        "/solutions/predictive-maintenance",
        "/solutions/oee-monitoring",
        "/industries/logistics-supply-chain",
        "/solutions/warehouse-management",
      ],
    },
  ],
  [
    {
      label: MARKETS.smb.label,
      regions: MARKETS.smb.shortRegions,
      links: [
        "/custom-software-development",
        "/solutions/ai-crm-optimization",
        "/solutions/ai-agents",
        "/solutions/mobile-apps",
      ],
    },
  ],
  [
    {
      label: "Engineering & AI",
      regions: "Worldwide",
      links: [
        "/solutions/ai-process-optimization",
        "/solutions/autonomous-decision-intelligence",
        "/solutions/iot-product-development",
        "/solutions/product-engineering",
      ],
    },
  ],
];

const AnimatedLink = ({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) => (
  <Link
    to={to}
    className="group flex items-center gap-4 text-sm font-medium tracking-wide text-zinc-500 hover:text-emerald-950 transition-all duration-300"
  >
    <span className="flex items-center gap-2">
      {children}
      <ArrowUpRight
        size={12}
        className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-emerald-500"
      />
    </span>
  </Link>
);

export default function Footer() {
  return (
    <footer className="bg-white text-zinc-900 pt-16 pb-8 font-sans border-t border-emerald-50 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
        <div className="absolute -bottom-24 -left-24 w-[600px] h-[600px] opacity-[0.08] md:opacity-[0.1]">
          <svg
            viewBox="0 0 200 200"
            fill="none"
            stroke="currentColor"
            className="text-emerald-600"
          >
            {[...Array(8)].map((_, i) => (
              <rect
                key={i}
                x={100 - i * 12}
                y={100 - i * 12}
                width={i * 24}
                height={i * 24}
                rx={i * 2}
                strokeWidth="0.5"
                transform={`rotate(${i * 5} 100 100)`}
              />
            ))}
          </svg>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.03)_0%,transparent_50%)]" />
      </div>

      <div className="max-w-7xl mx-auto lg:px-0 md:px-8 px-10 relative z-10">
        {/* Top: Logo + Inquiry — stacked on mobile/tablet, side-by-side on lg */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10 md:gap-12 lg:gap-16 mb-10">
          {/* Left: Logo + Tagline heading */}
          <div className="w-full lg:max-w-xl space-y-5 md:space-y-6">
            <div className="flex justify-start">
              <Link
                to="/"
                className="flex items-center group"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                <div className="relative h-12 lg:w-18 md:w-15 w-12  rounded-xl mr-0 md:mr-2">
                  <img
                    src="/logo.jpeg"
                    alt="LushWare"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-col space-y-0.5 md:space-y-1">
                  <span className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-wide text-stone-700 leading-none">
                    LUSH
                    <span
                      style={{
                        WebkitTextStroke: "1px #1c1917",
                        color: "transparent",
                      }}
                    >
                      WARE.
                    </span>
                  </span>
                  <span className="text-[8px] sm:text-[9px] md:text-[10px] tracking-tight md:tracking-tighter text-emerald-600 font-bold uppercase leading-none mt-0.5">
                    Business Operations on Autopilot
                  </span>
                </div>
              </Link>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light leading-[1.05] tracking-tight text-emerald-950 font-display">
              We believe in software that{" "}
              <span className="font-serif italic text-emerald-600 relative inline-block">
                feels
                <span className="absolute bottom-1 left-0 w-full h-px bg-emerald-200/50 -rotate-1"></span>
              </span>{" "}
              as good as it works.
            </h2>
          </div>

          {/* Right: Email + CTA — row on tablet, column on lg */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-6 md:gap-8 lg:gap-4">
            {/* Email */}
            <div className="group relative flex-1 sm:flex-none">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-emerald-700/80 mb-3 lg:text-right">
                Inquiries
              </p>
              <a
                href="mailto:info@lushware.net"
                className="block text-xl sm:text-2xl md:text-3xl font-extralight tracking-tighter text-emerald-950 transition-all duration-700 hover:opacity-40"
              >
                info@lushware.net
              </a>
              <div className="mt-3 h-px w-full bg-emerald-900/10 overflow-hidden">
                <div className="h-full w-0 bg-emerald-500 transition-all duration-700 group-hover:w-full" />
              </div>
            </div>

            {/* CTA Button */}
            <Link
              to="/contact"
              className="group relative flex items-center gap-6 px-8 py-3 text-[12px] font-bold uppercase tracking-[0.4em] text-emerald-950 transition-all"
            >
              <div className="absolute inset-0 rounded-full p-[1.5px] overflow-hidden">
                <div className="absolute inset-[-1000%] animate-[spin_10s_linear_infinite] group-hover:animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_0deg,#10b981_0deg,transparent_90deg,#34d399_180deg,transparent_270deg,#059669_360deg)] blur-[1px]" />
              </div>
              <div className="absolute inset-0 rounded-full border border-emerald-900/5 group-hover:border-emerald-500/10 transition-colors duration-500" />
              <div className="absolute inset-[1.5px] rounded-full bg-white z-0" />
              <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 group-hover:shadow-[inset_0_0_12px_rgba(16,185,129,0.05)] transition-all duration-500" />
              <span className="relative z-10 transition-colors duration-500 group-hover:text-emerald-800">
                Start a project
              </span>
              <div className="relative z-10 h-10 w-10 flex items-center justify-center">
                <div className="absolute inset-0 border-2 border-dashed border-emerald-500/40 rounded-full opacity-0 group-hover:opacity-100 group-hover:rotate-180 transition-all duration-1000" />
                <div className="h-8 w-8 bg-emerald-800 rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-300">
                  <ArrowUpRight
                    size={14}
                    strokeWidth={2}
                    className="text-white"
                  />
                </div>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1}
                  className="absolute text-emerald-950 group-hover:opacity-0 transition-opacity duration-300"
                />
              </div>
            </Link>
          </div>
        </div>

        {/* Links Grid — grouped by target market */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-y-10 md:gap-y-16 gap-x-6 md:gap-x-8 pb-8">
          {FOOTER_COLUMNS.map((column, ci) => (
            <div key={ci} className="space-y-8">
              {column.map((group) => (
                <div key={group.label} className="space-y-5 md:space-y-6">
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">
                    {group.label}
                    <span className="block mt-1.5 tracking-[0.2em] text-emerald-700/70">{group.regions}</span>
                  </h4>
                  <ul className="space-y-3 md:space-y-4">
                    {group.links.map((to) => (
                      <li key={to}>
                        <AnimatedLink to={to}>{PAGE_LINKS[to].name}</AnimatedLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}

          <div className="space-y-5 md:space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">
              Connect
            </h4>
            <ul className="space-y-3 md:space-y-4">
              {[
                {
                  name: "Instagram",
                  icon: Instagram,
                  href: "https://www.instagram.com/lush_ware_org/",
                },
                {
                  name: "LinkedIn",
                  icon: Linkedin,
                  href: "https://www.linkedin.com/company/lushware",
                },
                {
                  name: "Facebook",
                  icon: Facebook,
                  href: "https://web.facebook.com/lushware/?_rdc=1&_rdr#",
                },
              ].map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    className="group flex items-center gap-3 md:gap-4 text-sm font-medium tracking-wide text-zinc-500 hover:text-emerald-950 transition-all duration-300"
                  >
                    <div className="flex items-center justify-center w-5 h-5 overflow-hidden">
                      <social.icon
                        size={18}
                        strokeWidth={1.2}
                        className="transform transition-all duration-500 group-hover:text-emerald-500 group-hover:scale-110"
                      />
                    </div>
                    <span className="flex items-center gap-2">
                      {social.name}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-emerald-500"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-zinc-200">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-[11px] md:text-[12px] font-medium tracking-[0.15em] uppercase text-zinc-500">
              © {new Date().getFullYear()} LushWare. All Rights Reserved.
              <button
                type="button"
                onClick={openCookieSettings}
                className="ml-4 uppercase tracking-[0.15em] underline underline-offset-2 hover:text-emerald-600"
              >
                Cookie settings
              </button>
            </p>
          </div>

          {/* Region */}
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-zinc-500">
            <Globe size={13} strokeWidth={1.5} className="text-emerald-600" />
            <span>LK / Global</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
