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

// One slide per service category, in menu order. Photos in public/hero6/ are 4:5 WebP (1000×1250),
// converted from the Canva originals. The homepage <h1> sits on the first slide via `h1: true`.
const SLIDE_LAYOUT = {
  // 4:5 artwork (1000×1250) at the full width of the image column. No padding on
  // this box: aspect-ratio includes padding, which would make object-cover crop the sides.
  maxWidthClass: "w-full mt-0 lg:mt-10 md:max-w-lg lg:max-w-none xl:max-w-[540px]",
  aspectClass: "aspect-[4/5]",
  titleSizeClass: "text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[4rem] xl:text-[5.2rem] 2xl:text-[6rem]",
};

const heroSlides: HeroSlide[] = [
  {
    id: "deep-tech",
    titleTop: "Deep Tech",
    titleHighlight: "Engineering",
    titleOutline: "Services.",
    description:
      "Computer vision, digital twins, multimodal AI, scientific computing, edge AI and robotics: software that sees, simulates, understands and acts.",
    image: "/hero6/deep-tech.webp",
    alt: "Engineer holding a tablet, surrounded by deep tech visuals: machine vision on a circuit board, a building digital twin, flow simulation, multimodal AI and an autonomous robot",
    path: "/deep-tech",
    h1: true,
    ...SLIDE_LAYOUT,
  },
  {
    id: "research-development",
    titleTop: "Research &",
    titleHighlight: "Development",
    titleOutline: "Services.",
    description:
      "Feasibility studies, prototypes, research-to-production engineering and long-term R&D partnerships, from the first research question to a deployed system.",
    image: "/hero6/research-development.webp",
    alt: "Researcher examining a prototype circuit board beside a lab flask and laptop, surrounded by experiment charts and data",
    path: "/research-development",
    ...SLIDE_LAYOUT,
  },
  {
    id: "ai-intelligence",
    titleTop: "AI &",
    titleHighlight: "Intelligence",
    titleOutline: "Services.",
    description:
      "AI-driven process optimization, autonomous decision intelligence, AI-powered CRM optimization and AI agents that forecast, decide and act on your operations.",
    image: "/hero6/ai-intelligence.webp",
    alt: "Business leader pointing at AI interfaces: a process optimization loop, a forecast chart, a CRM funnel and an AI agent chat",
    path: "/ai-intelligence",
    ...SLIDE_LAYOUT,
  },
  {
    id: "hardware-iot",
    titleTop: "Hardware &",
    titleHighlight: "IoT",
    titleOutline: "Services.",
    description:
      "IoT product development and product engineering: connected devices, custom PCBs, embedded systems and firmware, from concept to market-ready hardware.",
    image: "/hero6/hardware-iot.webp",
    alt: "Hardware engineer inspecting a PCB beside a soldering iron, wireless sensor nodes and a gateway, with an enclosure exploded view and cloud dashboard",
    path: "/hardware-iot",
    ...SLIDE_LAYOUT,
  },
  {
    id: "software-digital",
    titleTop: "Software &",
    titleHighlight: "Digital",
    titleOutline: "Services.",
    description:
      "Complex software systems and iOS and Android apps: enterprise platforms, SaaS products, real-time systems and mobile apps built to scale.",
    image: "/hero6/software-digital.webp",
    alt: "Developer with a laptop and smartphone, surrounded by a web dashboard, mobile app screens and a cloud services architecture",
    path: "/software-digital",
    ...SLIDE_LAYOUT,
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
