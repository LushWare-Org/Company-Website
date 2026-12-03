import { Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";
import DeepTechIcon from "./DeepTechIcon";
import { DEEP_TECH_PATH, DEEP_TECH_SERVICES, type DeepTechSlug } from "@/data/deepTech";

type Category = "Deep Tech" | "Software & Digital" | "AI & Intelligence" | "Hardware & IoT";

interface Service {
  id: string;
  category: Category;
  title: string;
  desc: string;
  tags: string[];
  to?: string;
  color: string;
  Icon: () => React.ReactElement;
}

const deepTechIcon = (slug: DeepTechSlug) => () => <DeepTechIcon slug={slug} className="w-full h-full" />;

// Grouped by service category; Deep Tech first. AI & Intelligence and
// Hardware & IoT cards are unchanged.
const servicesData: Service[] = [
  ...DEEP_TECH_SERVICES.map(
    (s): Service => ({
      id: s.slug,
      category: "Deep Tech",
      title: s.name,
      desc: s.short,
      tags: s.hero.tags.slice(0, 2),
      to: s.path,
      color: "group-hover:text-emerald-600",
      Icon: deepTechIcon(s.icon),
    }),
  ),
  {
    id: "02",
    category: "Software & Digital",
    title: "Complex Software Systems Development",
    desc: "Enterprise systems, SaaS platforms, real-time web applications and APIs, engineered on scalable, cloud-native architectures.",
    tags: ["Enterprise & SaaS", "Distributed Systems"],
    to: "/custom-software-development",
    color: "group-hover:text-emerald-600",
    Icon: CustomDevIconRef,
  },
  {
    id: "03",
    category: "Software & Digital",
    title: "Mobile Apps Development",
    desc: "iOS and Android apps for customers, staff and field teams, built for smooth performance and connected to your systems.",
    tags: ["Flutter & React Native", "iOS & Android"],
    to: "/solutions/mobile-apps",
    color: "group-hover:text-emerald-600",
    Icon: MobileDevIconRef,
  },
  {
    id: "06",
    category: "AI & Intelligence",
    title: "AI Based Development",
    desc: "AI-powered tools and smart systems that help automate tasks, improve decisions, and boost efficiency.",
    tags: ["Gen AI", "Neural Workflows"],
    color: "group-hover:text-emerald-600",
    Icon: AIDevIconRef,
  },
  {
    id: "07",
    category: "AI & Intelligence",
    title: "AI-Driven Process Optimization",
    desc: "Forecast, simulate, and optimize operations.",
    tags: ["Forecasting", "Operational Optimization"],
    to: "/solutions/ai-process-optimization",
    color: "group-hover:text-emerald-600",
    Icon: ProductDevIconRef,
  },
  {
    id: "08",
    category: "AI & Intelligence",
    title: "Autonomous Decision Intelligence",
    desc: "Governed systems that decide and act.",
    tags: ["Decision Systems", "Governed Automation"],
    to: "/solutions/autonomous-decision-intelligence",
    color: "group-hover:text-emerald-600",
    Icon: AIDevIconRef,
  },
  {
    id: "13",
    category: "Hardware & IoT",
    title: "IoT Product Development",
    desc: "Connect devices and monitor them remotely.",
    tags: ["Connected Devices", "Remote Monitoring"],
    to: "/solutions/iot-product-development",
    color: "group-hover:text-emerald-600",
    Icon: CloudDevIconRef,
  },
  {
    id: "14",
    category: "Hardware & IoT",
    title: "Product Engineering",
    desc: "Device design, custom PCBs, and embedded systems.",
    tags: ["Custom PCBs", "Embedded Systems"],
    to: "/solutions/product-engineering",
    color: "group-hover:text-emerald-600",
    Icon: CustomDevIconRef,
  },
];

const ProductDevIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <rect
      x="4"
      y="8"
      width="56"
      height="40"
      rx="4"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <rect
      x="4"
      y="8"
      width="56"
      height="10"
      rx="4"
      stroke="currentColor"
      strokeWidth="2.5"
    />
    <circle cx="13" cy="13" r="2" fill="currentColor" />
    <circle cx="21" cy="13" r="2" fill="currentColor" />
    <circle cx="29" cy="13" r="2" fill="currentColor" />
    <path
      d="M20 32L27 25L34 32L44 22"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="44" cy="22" r="3" fill="currentColor" />
    <path
      d="M12 56H52"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M24 48V56"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M40 48V56"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M14 35H18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M50 35H46"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M14 39H22"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M50 39H38"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const CustomDevIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M22 20L10 32L22 44"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M42 20L54 32L42 44"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M36 14L28 50"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="10" cy="32" r="3" fill="currentColor" />
    <circle cx="54" cy="32" r="3" fill="currentColor" />
    <path
      d="M4 8H60"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.3"
    />
    <path
      d="M4 56H60"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.3"
    />
  </svg>
);

const CloudDevIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M48 38C52.4183 38 56 34.4183 56 30C56 25.5817 52.4183 22 48 22C47.5868 22 47.1809 22.0299 46.784 22.0878C45.4469 17.4197 41.1441 14 36 14C29.3726 14 24 19.3726 24 26C24 26.3381 24.0143 26.6728 24.0423 27.0034C21.7186 27.5854 20 29.5935 20 32C20 34.7614 22.2386 37 25 37"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M16 38C12.6863 38 10 40.6863 10 44C10 47.3137 12.6863 50 16 50H50C53.3137 50 56 47.3137 56 44C56 40.6863 53.3137 38 50 38H48"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 38V28"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M27 33L32 28L37 33"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="44" r="2" fill="currentColor" />
    <circle cx="28" cy="44" r="2" fill="currentColor" />
    <circle cx="36" cy="44" r="2" fill="currentColor" />
  </svg>
);

const MobileDevIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect x="16" y="4" width="32" height="56" rx="6" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M16 14H48M16 50H48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="32" cy="55" r="2" fill="currentColor" />
    <path d="M25 8H39" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    <rect x="22" y="20" width="20" height="14" rx="3" stroke="currentColor" strokeWidth="2" />
    <path d="M26 38H38M26 42H34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
  </svg>
);

const AIDevIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="32" cy="32" r="4" fill="currentColor" />
    <path
      d="M32 8V16"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M32 48V56"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M8 32H16"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M48 32H56"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M15.5147 15.5147L21.1716 21.1716"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M42.8284 42.8284L48.4853 48.4853"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M48.4853 15.5147L42.8284 21.1716"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M21.1716 42.8284L15.5147 48.4853"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="32" cy="8" r="3" fill="currentColor" />
    <circle cx="32" cy="56" r="3" fill="currentColor" />
    <circle cx="8" cy="32" r="3" fill="currentColor" />
    <circle cx="56" cy="32" r="3" fill="currentColor" />
    <circle cx="15" cy="15" r="2.5" fill="currentColor" />
    <circle cx="49" cy="49" r="2.5" fill="currentColor" />
    <circle cx="49" cy="15" r="2.5" fill="currentColor" />
    <circle cx="15" cy="49" r="2.5" fill="currentColor" />
  </svg>
);

// The icon components above are declared after servicesData; these wrappers resolve them at render time.
function CustomDevIconRef() {
  return <CustomDevIcon />;
}
function AIDevIconRef() {
  return <AIDevIcon />;
}
function ProductDevIconRef() {
  return <ProductDevIcon />;
}
function MobileDevIconRef() {
  return <MobileDevIcon />;
}
function CloudDevIconRef() {
  return <CloudDevIcon />;
}

export default function ServicesSection() {
  const navigate = useNavigate();

  return (
    <section
      data-reveal
      className="bg-[#ffffff] px-6 sm:px-6 py-12 sm:py-16 lg:py-28 relative"
    >
      <div className="max-w-8xl px-0 lg:px-24 mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
          {/* ── Sidebar / Header ── */}
          <div className="lg:w-[45%] lg:sticky lg:top-50 h-fit">
            {/* Inject fonts to match Project Base theme */}
            <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
    .svc-serif { font-family: 'DM Serif Display', serif; }
    .svc-sans  { font-family: 'DM Sans', sans-serif; }
    .svc-grid-dot {
      background-image: radial-gradient(circle, #d1fae5 1px, transparent 1px);
      background-size: 28px 28px;
    }
    .svc-sweep-btn::after {
      content: '';
      position: absolute;
      inset: 0;
      background: #059669;
      transform: translateX(-101%);
      transition: transform 0.45s cubic-bezier(0.85,0,0.15,1);
      z-index: 0;
    }
    .svc-sweep-btn:hover::after { transform: translateX(0); }
  `}</style>

            <div className="relative flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* Dot grid background accent */}
              <div className="svc-grid-dot absolute inset-0 -z-10 opacity-50 pointer-events-none rounded-xl" />

              {/* Badge */}
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-7">
                <div className="h-px w-8 bg-emerald-600" />
                <div className="px-3 py-1 border border-emerald-600 text-[10px] font-bold text-emerald-700 uppercase tracking-[0.22em] svc-sans">
                  Our Services
                </div>
                <div className="h-px w-8 bg-emerald-600" />
              </div>

              {/* Heading */}
              <h2 className="svc-serif text-4xl sm:text-6xl lg:text-5xl xl:text-[4.0rem] leading-[1.1] font-normal tracking-tight text-slate-900 mb-6 lg:mb-6">
                <span className="svc-serif block lg:whitespace-nowrap">Our Specialized</span>
                <span className="font-normal block lg:whitespace-nowrap text-emerald-600">
                  Engineering Services.
                </span>
              </h2>

              {/* Description */}
              <p className="svc-sans text-slate-700 text-lg font-light leading-relaxed mb-8 max-w-xs mx-auto lg:mx-0 lg:max-w-none">
Deep tech engineering in computer vision, simulation, multimodal AI, scientific computing, edge AI and robotics, alongside AI, hardware and complex software systems built around your goals.
              </p>

              {/* CTA Button */}
              <button
                onClick={() => navigate(DEEP_TECH_PATH)}
                className="svc-sweep-btn svc-sans cursor-pointer group relative overflow-hidden h-12 px-9 bg-slate-900 transition-shadow duration-300 hover:shadow-[0_16px_48px_rgba(0,0,0,0.15)]"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  <span className="text-white text-[10px] font-bold uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-300">
                    Explore Deep Tech
                  </span>
                  <svg
                    className="w-3.5 h-3.5 text-white transition-transform duration-500 group-hover:translate-x-1.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          {/* ── Service Cards ── */}
          <div className="lg:w-[60%] space-y-8 sm:space-y-6 lg:mt-0 md:mt-8 mt-4 px-0 md:px-12 lg:px-0 lg:space-y-14">
            {servicesData.map((service, index) => {
              const IconComponent = service.Icon;
              const number = String(index + 1).padStart(2, "0");
              const firstInCategory = index === 0 || servicesData[index - 1].category !== service.category;
              const cardContent = (
                <div className="p-8 sm:p-8 md:p-10 relative z-10">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8 lg:gap-14">
                    <div className="flex sm:flex-col items-center gap-4 sm:gap-0 flex-shrink-0">
                      <span className="text-xs font-bold text-slate-300 tracking-widest sm:hidden">
                        {number}
                      </span>
                      {IconComponent && (
                        <div className="relative flex-shrink-0">
                          <div className="absolute inset-0 bg-emerald-500/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          <div className="relative w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 text-emerald-600 transition-transform duration-500 group-hover:scale-110">
                            <IconComponent />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3 sm:space-y-4 flex-1 min-w-0">
                      <div className="space-y-1">
                        <span className="hidden sm:block text-xs font-bold text-slate-300 tracking-widest mb-1">
                          {number}
                        </span>
                        <h4 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight leading-tight">
                          {service.title}
                        </h4>
                      </div>
                      <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                        {service.desc}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1 sm:pt-3">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 sm:px-4 py-1 sm:py-1.5 text-[9px] sm:text-[10px] uppercase tracking-wider rounded-full font-bold bg-slate-50 text-slate-500 border border-slate-200 transition-all duration-300 group-hover:bg-emerald-50 group-hover:border-emerald-100 group-hover:text-emerald-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="hidden lg:block self-center opacity-0 -translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0 flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-emerald-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              );
              const cardClassName = "group relative bg-white border border-slate-300 rounded-2xl sm:rounded-3xl transition-all duration-500 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden";

              const card = service.to ? (
                <Link to={service.to} className={`${cardClassName} block w-full text-left`}>
                  {cardContent}
                </Link>
              ) : (
                <div className={cardClassName}>{cardContent}</div>
              );
              return (
                <Fragment key={service.id}>
                  {firstInCategory && (
                    <h3 className="svc-sans flex items-center gap-3 pt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                      <span aria-hidden className="h-px w-8 bg-emerald-600" />
                      {service.category}
                    </h3>
                  )}
                  {card}
                </Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
