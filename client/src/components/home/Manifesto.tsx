import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { DEEP_TECH_SERVICES } from "@/data/deepTech";
import { RD_SERVICES } from "@/data/rdServices";
import { HOME_CATEGORIES, SERVICE_COUNT } from "./homeData";

const STATEMENT =
  "We engineer software that sees, simulates, understands and acts, and we run the research that proves it works before you commit to building it.";
const WORDS = STATEMENT.split(" ");
const HIGHLIGHT = new Set(["sees,", "simulates,", "understands", "acts,", "research"]);

const FACTS = [
  { value: "2020", label: "Building software since" },
  { value: String(HOME_CATEGORIES.length), label: "Service categories" },
  { value: String(DEEP_TECH_SERVICES.length), label: "Deep tech disciplines" },
  { value: `${RD_SERVICES.length}`, label: "R&D stages, TRL 1–9" },
];

/** Opening statement: words light up as the section scrolls through the viewport. */
export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  // Fully lit on the server render; the effect dims it to the scroll position.
  const [lit, setLit] = useState(WORDS.length);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.2)));
      setLit(Math.round(p * WORDS.length));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="relative bg-white overflow-hidden">
      <div aria-hidden className="lw-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="relative max-w-7xl mx-auto px-6 pt-24 md:pt-36 pb-20 md:pb-28">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12 md:mb-16">
          <p className="lw-label lw-mono text-emerald-700">
            <span>[ 01 ]</span>
            <span className="h-px w-10 bg-emerald-600" />
            <span>What we do</span>
          </p>
          <p className="lw-mono text-[11px] tracking-[0.18em] uppercase text-slate-400">{SERVICE_COUNT} services · worldwide</p>
        </div>

        <div ref={ref}>
          <h2 className="lw-serif text-[2.1rem] leading-[1.12] sm:text-5xl md:text-6xl lg:text-[4.4rem] lg:leading-[1.06] tracking-tight max-w-6xl">
            {WORDS.map((w, i) => (
              <span
                key={i}
                className={`transition-colors duration-300 ${
                  i < lit ? (HIGHLIGHT.has(w) ? "text-emerald-600" : "text-slate-900") : "text-slate-200"
                }`}
              >
                {w}{" "}
              </span>
            ))}
          </h2>
        </div>

        <div className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 border-t border-slate-200">
          {FACTS.map((f, i) => (
            <div key={f.label} className={`py-8 pr-6 ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i % 2 ? "border-l pl-6 lg:pl-8" : ""} border-slate-200`}>
              <p className="lw-serif text-5xl md:text-6xl text-slate-900 leading-none mb-3">{f.value}</p>
              <p className="lw-mono text-[11px] tracking-[0.14em] uppercase text-slate-500">{f.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link to="/deep-tech" className="group inline-flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">Explore Deep Tech</span>
            <span aria-hidden className="text-emerald-600 transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link to="/research-development" className="group inline-flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">How our R&amp;D works</span>
            <span aria-hidden className="text-emerald-600 transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
