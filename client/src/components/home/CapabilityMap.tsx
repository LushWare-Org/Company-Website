import { useState } from "react";
import { Link } from "react-router-dom";
import { HOME_CATEGORIES } from "./homeData";

/**
 * Interactive map of all five service categories. Every panel is rendered (inactive ones hidden),
 * so the prerendered page links to every service.
 */
export default function CapabilityMap() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="lw-map" className="relative overflow-hidden bg-slate-950 text-white">
      <div aria-hidden className="lw-grid-dark absolute inset-0" />
      <div aria-hidden className="absolute -top-48 right-0 w-[720px] h-[720px] rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <p className="lw-label lw-mono text-emerald-400 mb-6">
              <span>[ 02 ]</span>
              <span className="h-px w-10 bg-emerald-500" />
              <span>Capability map</span>
            </p>
            <h2 id="lw-map" className="lw-serif text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
              Five practices. <span className="text-emerald-400">One engineering team.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-slate-400 text-lg leading-relaxed">
            Most real systems cross categories: research becomes a prototype, a prototype becomes software on a device, the device feeds an AI. One team carries it through.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10">
          {/* Category selector */}
          <div role="tablist" aria-label="Service categories" className="lg:col-span-5 flex flex-col border-t border-white/10">
            {HOME_CATEGORIES.map((c, i) => {
              const on = i === active;
              return (
                <button
                  key={c.code}
                  id={`lw-tab-${c.code}`}
                  role="tab"
                  aria-selected={on}
                  aria-controls={`lw-panel-${c.code}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`group relative text-left flex items-center gap-5 py-5 md:py-6 pr-4 border-b border-white/10 transition-colors cursor-pointer ${
                    on ? "text-white" : "text-slate-500 hover:text-slate-200"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute left-0 bottom-[-1px] h-px bg-emerald-400 transition-all duration-500 ${on ? "w-full" : "w-0"}`}
                  />
                  <span className={`lw-mono text-xs w-8 shrink-0 ${on ? "text-emerald-400" : ""}`}>0{i + 1}</span>
                  <span className="flex-1">
                    <span className="block text-xl md:text-2xl font-semibold tracking-tight">{c.name}</span>
                  </span>
                  <span className={`lw-mono text-[11px] shrink-0 border px-2 py-1 ${on ? "border-emerald-400/60 text-emerald-300" : "border-white/10"}`}>
                    {c.code} · {c.services.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active category panel */}
          <div className="lg:col-span-7">
            {HOME_CATEGORIES.map((c, i) => (
              <div
                key={c.code}
                id={`lw-panel-${c.code}`}
                role="tabpanel"
                aria-labelledby={`lw-tab-${c.code}`}
                hidden={i !== active}
                className="lw-ticks text-emerald-400 h-full border border-white/10 bg-slate-900/60 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between gap-4 px-6 md:px-8 py-4 border-b border-white/10">
                  <span className="lw-mono text-[11px] tracking-[0.18em] uppercase text-slate-400">
                    {c.code} / {String(c.services.length).padStart(2, "0")} services
                  </span>
                  <span className="lw-mono text-[11px] text-emerald-400 inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 lw-a-blink" />
                    online
                  </span>
                </div>
                <div className="px-6 md:px-8 pt-8 pb-4">
                  <p className="text-slate-300 text-lg leading-relaxed max-w-xl">{c.short}</p>
                </div>
                <ul className="px-3 md:px-5 pb-4">
                  {c.services.map((s, j) => (
                    <li key={s.path}>
                      <Link to={s.path} className="group flex items-start gap-4 px-3 py-4 border-t border-white/5 hover:bg-white/[0.04] transition-colors">
                        <span className="lw-mono text-[11px] text-slate-500 pt-1 w-12 shrink-0">
                          {c.code}-{String(j + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block font-semibold text-white group-hover:text-emerald-300 transition-colors">{s.name}</span>
                          <span className="block text-sm text-slate-400 leading-relaxed mt-1">{s.desc}</span>
                        </span>
                        <span aria-hidden className="text-emerald-400 pt-0.5 transition-transform group-hover:translate-x-1">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="px-6 md:px-8 py-5 border-t border-white/10">
                  <Link to={c.path} className="group inline-flex items-center gap-3">
                    <span className="lw-mono text-xs tracking-[0.16em] uppercase text-emerald-300 group-hover:text-white transition-colors">
                      Open {c.name}
                    </span>
                    <span aria-hidden className="text-emerald-300 transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
