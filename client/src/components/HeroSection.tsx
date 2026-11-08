import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

type HeroSlide = {
  id: string;
  titleTop: string;
  titleHighlight: string;
  titleOutline: string;
  description: string;
  image: string;
  maxWidthClass: string;
  aspectClass: string;
  titleSizeClass: string;
  path: string;
  /** Image alt text; defaults to the slide title. */
  alt?: string;
  /** Renders the homepage <h1> (exactly one slide); the others use h2. */
  h1?: boolean;
};

// Grouped like the Solutions menu: AI & Intelligence → Hardware & IoT → Software & Digital.
// The homepage <h1> stays on the Custom Software slide (main service keyword) via `h1: true`.
const heroSlides: HeroSlide[] = [
  // ── AI & Intelligence ──
  {
    id: "07",
    titleTop: "AI-Driven",
    titleHighlight: "Process",
    titleOutline: "Optimization.",
    description:
      "AI-powered operational intelligence that helps businesses understand what is happening, predict what comes next, and optimize complex operational decisions.",
    image: "/hero3/ai-optimization.jpg",
    maxWidthClass: "w-full px-4 mt-0 lg:mt-12 sm:px-6 md:max-w-lg lg:max-w-md",
    aspectClass: "aspect-[3/4] sm:aspect-[4/5] lg:aspect-[2/3]",
    titleSizeClass: "text-5xl md:text-7xl lg:text-[6.4rem]",
    path: "/solutions/ai-process-optimization",
  },
  {
    id: "08",
    titleTop: "Autonomous",
    titleHighlight: "Decision",
    titleOutline: "Intelligence.",
    description:
      "Intelligent decision systems that continuously observe operations, evaluate conditions, optimize actions, and adapt through real-time feedback.",
    image: "/hero3/autonomous-decision.jpg",
    maxWidthClass: "w-full px-4 lg:mt-16 mt-0 sm:px-6 md:max-w-lg lg:max-w-md",
    aspectClass: "aspect-[3/4] sm:aspect-[4/5] lg:aspect-[2/3]",
    titleSizeClass: "text-5xl md:text-7xl lg:text-[6.4rem]",
    path: "/solutions/autonomous-decision-intelligence",
  },
  {
    id: "01",
    titleTop: "AI-Powered",
    titleHighlight: "CRM",
    titleOutline: "Optimization.",
    description:
      "AI agents inside Salesforce, HubSpot, Zoho CRM and Pipedrive that qualify leads, follow up, prevent churn and forecast revenue.",
    image: "/hero3/crm5.jpg",
    maxWidthClass: "w-full px-4 sm:px-6  md:max-w-lg lg:max-w-lg",
    aspectClass: "aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto",
    titleSizeClass: "text-5xl md:text-7xl lg:text-[6rem]",
    path: "/solutions/ai-crm-optimization",
    alt: "AI-powered CRM optimization dashboard",
  },
  {
    id: "02",
    titleTop: "AI Agents &",
    titleHighlight: "AI Chatbots",
    titleOutline: "Solutions.",
    description:
      "Intelligent AI agents and chatbots that automate support, sales, and internal operations with precision.",
    image: "/hero3/ai5.jpg",
    maxWidthClass: "w-full px-4 sm:px-6 md:max-w-lg lg:mt-4 mt-0 lg:max-w-lg",
    aspectClass: "aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto",
    titleSizeClass: "text-5xl md:text-7xl lg:text-[6.5rem]",
    path: "/solutions/ai-agents"
  },
  // ── Hardware & IoT ──
  {
    id: "06",
    titleTop: "IoT & Embedded",
    titleHighlight: " Systems",
    titleOutline: "Development.",
    description:
      "Connected devices and custom-built software that turn physical hardware into intelligent, data-driven systems.",
    image: "/hero3/iot5.jpg",
    maxWidthClass: "w-full px-4 sm:px-6 md:max-w-lg lg:max-w-lg",
    aspectClass: "aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto",
    titleSizeClass: "text-5xl md:text-7xl lg:text-[6.1rem]",
    path: "/solutions/iot-product-development"
  },
  {
    id: "09",
  titleTop: "Product",
  titleHighlight: "Engineering",
  titleOutline: "& Embedded Systems.",
    description:
      "From product design and PCB engineering to embedded systems and intelligent connected products.",
    image: "/hero3/product-engineering.jpg",
    maxWidthClass: "w-full px-4 lg:mt-16 mt-0 sm:px-6 md:max-w-lg lg:max-w-md",
    aspectClass: "aspect-[3/4] sm:aspect-[4/5] lg:aspect-[2/3]",
    titleSizeClass: "text-5xl md:text-7xl lg:text-[6.1rem]",
    path: "/solutions/product-engineering"
  },
  // ── Software & Digital ──
  {
    id: "10",
    titleTop: "Custom",
    titleHighlight: "Software",
    titleOutline: "Development.",
    description:
      "Custom CRMs, web apps, portals and AI automation for growing businesses worldwide — built first, with no upfront payment.",
    image: "/hero3/crm5.jpg",
    maxWidthClass: "w-full px-4 sm:px-6 md:max-w-lg lg:max-w-md",
    aspectClass: "aspect-[3/4] sm:aspect-[4/5] lg:aspect-[2/3]",
    titleSizeClass: "text-5xl md:text-7xl lg:text-[6.5rem]",
    path: "/custom-software-development",
    alt: "Custom CRM and business software dashboard built for a growing company",
    h1: true,
  },
  {
    id: "03",
    titleTop: "Business",
    titleHighlight: "Process",
    titleOutline: "Management.",
    description:
      "Streamline operations with BPM systems built for efficiency, visibility, and long-term growth.",
    image: "/hero3/bpm5.jpg",
    maxWidthClass: "w-full px-4 sm:px-6 md:max-w-lg lg:max-w-xl",
    aspectClass: "aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:pt-2",
    titleSizeClass: "text-5xl md:text-7xl lg:text-[6.5rem]",
    path: "/solutions/bpm"
  },
  {
    id: "04",
    titleTop: "Business &",
    titleHighlight: "Corporate",
    titleOutline: "Websites.",
    description:
      "High-end corporate websites crafted to communicate trust, clarity, and brand authority.",
    image: "/hero3/web3.jpg",
    maxWidthClass: "w-full px-4 sm:px-6 md:max-w-xl xl:max-w-2xl",
    aspectClass: "aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto",
    titleSizeClass: "text-5xl md:text-7xl lg:text-[6.5rem]",
    path: "/solutions/websites"
  },
  {
    id: "05",
    titleTop: "Mobile",
    titleHighlight: "App",
    titleOutline: "Development.",
    description:
      "iOS and Android apps for your customers, staff and field teams, built in Flutter or React Native and connected to your systems.",
    image: "/hero3/app.jpg",
    maxWidthClass: "w-full px-4 sm:px-6 md:max-w-lg lg:max-w-md",
    aspectClass: "aspect-[3/4] sm:aspect-[4/5] lg:aspect-[2/3]",
    titleSizeClass: "text-5xl md:text-7xl lg:text-[6.5rem]",
    path: "/solutions/mobile-apps",
    alt: "Business mobile app for iOS and Android on a smartphone",
  },
];

export default function HeroSection() {
  return (
    <section className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1200}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        slidesPerView={1}
        loop={true}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        pagination={{
          clickable: true,
          el: ".custom-pagination",
          renderBullet: (_index, className) => {
            return `<span class="${className}"></span>`;
          },
        }}
        className="h-full w-full hero-swiper"
      >
        {heroSlides.map((slide) => {
          // Only the slide flagged `h1` carries the page <h1>; the rest are h2.
          const Heading = slide.h1 ? "h1" : "h2";
          return (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full px-6 md:px-16 lg:px-20 flex flex-col justify-start lg:justify-center pt-20 sm:pt-24 md:pt-28 lg:pt-0 z-10 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-center">
                {/* Left Content */}
                <div className="lg:col-span-7 lg:pt-12 flex flex-col md:items-center lg:items-start">
                  <Heading className="flex flex-col gap-0 select-none mb-6 md:items-center lg:items-start md:text-center lg:text-left">
                    <span className={`${slide.titleSizeClass} font-black text-emerald-600 sm:text-transparent uppercase leading-[0.8] tracking-tighter hero-line hero-stroke`}>
                      {slide.titleTop}
                    </span>
                    <span className={`${slide.titleSizeClass} font-black tracking-tighter text-stone-900 uppercase leading-[0.8] mb-1 hero-line`}>
                      {slide.titleHighlight}
                    </span>

                    <span className={`${slide.titleSizeClass} font-black text-emerald-600 uppercase leading-[0.8] tracking-tighter hero-line hero-stroke`}>
                      {slide.titleOutline}
                    </span>
                  </Heading>

                  <p className="text-xl font-medium text-stone-600 max-w-xl mb-8 mt-4 hero-line md:text-center lg:text-left md:mx-auto lg:mx-0">
                    {slide.description}
                  </p>

                  <div className="flex flex-row gap-4 w-full lg:w-max md:justify-center lg:justify-start">
                    {/* Learn More Button */}
                    <Link
                      to={slide.path}
                      aria-label={`Learn more about ${slide.titleTop} ${slide.titleHighlight} ${slide.titleOutline}`.replace(/\s+/g, " ").replace(/\.$/, "")}
                      className="group relative cursor-pointer rounded-md px-8 py-4 bg-white border border-black overflow-hidden transition-all duration-500 hover:scale-105"
                    >
                      <span className="relative z-10 text-[14px] font-bold tracking-[0.2em] uppercase text-black transition-colors duration-500 group-hover:text-white">
                        Learn More
                      </span>
                      <div className="absolute inset-0 bg-emerald-600 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0"></div>
                    </Link>
                    {/* Start Your Project Button */}
                    <Link
                      to="/contact"
                      className="group relative cursor-pointer rounded-xs px-8 py-4 bg-stone-900 overflow-hidden lg:shadow-2xl shadow-none transition-all duration-500 hover:scale-105"
                    >
                      <span className="relative z-10 text-[14px] font-bold tracking-[0.2em] uppercase text-white">
                        Start Your Project
                      </span>
                      <div className="absolute inset-0 bg-emerald-600 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0"></div>
                    </Link>
                  </div>
                </div>

                {/* Right Image */}
                <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
                  <div
                    className={`relative w-full hero-image-container ${slide.maxWidthClass} ${slide.aspectClass}`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.alt ?? `${slide.titleTop} ${slide.titleHighlight} ${slide.titleOutline}`}
                      className="w-full h-full object-cover hero-image"
                    />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          );
        })}

        {/* Custom Navigation Arrows */}
        <div className="absolute bottom-9 left-6 lg:left-20 z-20 flex gap-4">
          <button className="custom-prev group cursor-pointer flex h-12 w-12 items-center justify-center rounded-lg border border-stone-300 hover:border-stone-900 transition-all duration-300 bg-white/80 backdrop-blur-sm">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="transition-transform group-hover:-translate-x-1"
            >
              <path
                d="M19 12H5M5 12L12 19M5 12L12 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button className="custom-next group cursor-pointer flex h-12 w-12 items-center justify-center rounded-lg border border-stone-300 hover:border-stone-900 transition-all duration-300 bg-white/80 backdrop-blur-sm">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="transition-transform group-hover:translate-x-1"
            >
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </Swiper>

      <style>{`
        .hero-swiper .swiper-slide {
          opacity: 0;
          transition: opacity 600ms ease;
        }
        .hero-swiper .swiper-slide-active {
          opacity: 1;
        }
        .custom-pagination {
          position: absolute;
          right: 24px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 30;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .custom-pagination .swiper-pagination-bullet {
          background: #d6d3d1 !important;
          opacity: 1 !important;
          width: 10px !important;
          height: 10px !important;
          margin: 0 !important;
          border-radius: 999px;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .custom-pagination .swiper-pagination-bullet-active {
          background: #065f46 !important;
          transform: scale(1.3);
        }
        .hero-stroke {
          -webkit-text-stroke: 0 transparent;
        }
        @media (min-width: 640px) {
          .hero-stroke {
            -webkit-text-stroke: 2px #1c1917;
          }
        }
        .hero-image-container {
          animation: fadeInScale 1s ease-out;
        }
        .hero-image {
          transition: transform 6s ease-out;
        }
        .swiper-slide-active .hero-image {
          transform: scale(1.05);
        }
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

      `}</style>
    </section>
  );
}
