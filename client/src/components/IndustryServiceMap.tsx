import { useState } from "react";
import { Link } from "react-router-dom";
import { PAGE_LINKS } from "@/data/links";
import { CATEGORY_ORDER, INDUSTRY_SERVICES, type IndustryKey } from "@/data/industryServices";
import { HOME_CATEGORIES } from "@/components/home/homeData";
import "@/components/home/home.css";

const CATEGORY = Object.fromEntries(HOME_CATEGORIES.map((c) => [c.code, c]));

/**
 * "How we serve <industry>": the five service categories (homepage slider) as a connected blueprint.
 * Selecting a node opens what we can build for this industry and the services involved.
 * Every panel is rendered (inactive ones hidden) so the prerendered page links to every service.
 */
export default function IndustryServiceMap({ industry, className = "" }: { industry: IndustryKey; className?: string }) {
  const map = INDUSTRY_SERVICES[industry];
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby={`ism-${industry}`} className={`lw-home ${className}`}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;500&display=swap');`}</style>
      <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white">
        <div aria-hidden className="lw-grid-dark absolute inset-0" />
        <div aria-hidden className="absolute -top-40 right-0 w-[640px] h-[640px] rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative px-6 sm:px-10 lg:px-14 pt-12 md:pt-16 pb-10">
          {/* Header */}
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="lw-label lw-mono text-emerald-400 mb-5">
                <span>[ Service map ]</span>
                <span className="h-px w-10 bg-emerald-500" />
                <span>5 categories</span>
              </p>
              <h2 id={`ism-${industry}`} className="lw-serif text-3xl sm:text-4xl md:text-5xl leading-[1.08] tracking-tight">
                How we serve <span className="text-emerald-400">{map.industry}</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-slate-400 leading-relaxed">{map.intro}</p>
          </div>

          {/* Blueprint: five connected nodes */}
          <div className="relative">
            <svg aria-hidden className="hidden lg:block absolute left-[10%] right-[10%] top-[22px] w-[80%] h-2 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 2">
              <line x1="0" y1="1" x2="100" y2="1" stroke="#34d399" strokeOpacity="0.25" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
              <line x1="0" y1="1" x2="100" y2="1" stroke="#34d399" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="lw-a-flow" />
            </svg>
            <div role="tablist" aria-label="Service categories" className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {CATEGORY_ORDER.map((code, i) => {
                const on = i === active;
                return (
                  <button
                    key={code}
                    id={`ism-${industry}-tab-${code}`}
                    role="tab"
                    aria-selected={on}
                    aria-controls={`ism-${industry}-panel-${code}`}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className={`group relative flex flex-col items-start lg:items-center text-left lg:text-center rounded-2xl border px-4 pt-4 pb-5 cursor-pointer transition-all duration-300 ${
                      on ? "border-emerald-400/70 bg-emerald-400/[0.07] shadow-[0_0_40px_-12px_rgba(52,211,153,0.5)]" : "border-white/10 bg-slate-950/80 hover:border-white/25"
                    }`}
                  >
                    <span
                      className={`lw-mono text-[11px] w-11 h-11 rounded-full border flex items-center justify-center mb-4 transition-colors ${
                        on ? "border-emerald-400 bg-emerald-400 text-slate-950" : "border-white/20 bg-slate-900 text-slate-400 group-hover:text-white"
                      }`}
                    >
                      {code}
                    </span>
                    <span className={`block font-semibold leading-snug ${on ? "text-white" : "text-slate-300"}`}>{CATEGORY[code].name}</span>
                    <span className="block text-[13px] leading-snug text-slate-500 mt-1.5">{map.uses[code].tagline}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panels */}
          {CATEGORY_ORDER.map((code, i) => {
            const use = map.uses[code];
            const cat = CATEGORY[code];
            return (
              <div
                key={code}
                id={`ism-${industry}-panel-${code}`}
                role="tabpanel"
                aria-labelledby={`ism-${industry}-tab-${code}`}
                hidden={i !== active}
                className="lw-ticks text-emerald-400 mt-6 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm"
              >
                <div className="grid lg:grid-cols-12">
                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 lg:border-r border-white/10">
                    <p className="lw-mono text-[11px] tracking-[0.16em] uppercase text-emerald-400 mb-4">
                      {code} × {map.industry}
                    </p>
                    <h3 className="lw-serif text-2xl sm:text-3xl text-white leading-tight mb-3">{use.title}</h3>
                    <p className="text-slate-400 leading-relaxed mb-8">{use.text}</p>
                    <p className="lw-mono text-[10px] tracking-[0.18em] uppercase text-slate-500 mb-3">What we can build for you</p>
                    <ol className="space-y-px">
                      {use.builds.map((b, j) => (
                        <li key={b} className="flex gap-4 py-3 border-t border-white/5">
                          <span className="lw-mono text-[11px] text-emerald-400/80 pt-0.5 w-6 shrink-0">{String(j + 1).padStart(2, "0")}</span>
                          <span className="text-slate-200 leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 border-t lg:border-t-0 border-white/10 flex flex-col">
                    <p className="lw-mono text-[10px] tracking-[0.18em] uppercase text-slate-500 mb-3">Services involved</p>
                    <ul className="mb-8">
                      {use.services.map((p) => (
                        <li key={p}>
                          <Link to={p} className="group flex items-start justify-between gap-4 py-3 border-t border-white/5">
                            <span className="text-[15px] font-medium text-white group-hover:text-emerald-300 transition-colors">{PAGE_LINKS[p].name}</span>
                            <span aria-hidden className="text-emerald-400 transition-transform group-hover:translate-x-1">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link to={cat.path} className="group mt-auto inline-flex items-center gap-3 self-start border border-white/15 hover:border-emerald-400 px-5 py-3 transition-colors">
                      <span className="lw-mono text-[11px] tracking-[0.16em] uppercase text-emerald-300 group-hover:text-white transition-colors">
                        All {cat.name} services
                      </span>
                      <span aria-hidden className="text-emerald-300 transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}

          {/* How it connects */}
          <div className="mt-8 flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6">
            <p className="lw-mono text-[10px] tracking-[0.18em] uppercase text-emerald-400 shrink-0">How it connects</p>
            <p className="text-sm text-slate-400 leading-relaxed">{map.flow}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
