import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { DEEP_TECH_PATH, DEEP_TECH_SERVICES } from "@/data/deepTech";
import LabDemo from "./LabDemos";

// Bento layout: wide tiles first and last.
const SPAN = ["md:col-span-2", "", "", "", "", "md:col-span-2"];

/** "Inside the lab": one animated, illustrative scene per Deep Tech discipline, each linking to its page. */
export default function DeepTechLab() {
  return (
    <section aria-labelledby="lw-lab" className="relative bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14 md:mb-16">
          <div className="lg:col-span-8">
            <p className="lw-label lw-mono text-emerald-700 mb-6">
              <span>[ 03 ]</span>
              <span className="h-px w-10 bg-emerald-600" />
              <span>Inside the lab</span>
            </p>
            <h2 id="lw-lab" className="lw-serif text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight text-slate-900">
              Six deep tech disciplines, <span className="text-emerald-600">in motion.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-slate-500 leading-relaxed mb-4">
              Each scene sketches the technique behind a service: inspection, simulation, multimodal models, physics, edge inference and autonomy.
            </p>
            <p className="lw-mono text-[10px] tracking-[0.16em] uppercase text-slate-400">Illustrative visualisations</p>
          </div>
        </div>

        <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {DEEP_TECH_SERVICES.map((s, i) => {
            return (
              <li key={s.slug} className={`${SPAN[i]} ${i === 0 || i === 5 ? "lg:col-span-2" : ""}`} style={{ "--dt": s.accent.bright } as CSSProperties}>
                <Link
                  to={s.path}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-slate-950 ring-1 ring-slate-900/10 hover:ring-[var(--dt)] hover:-translate-y-1 hover:shadow-[0_40px_80px_-40px_rgba(2,6,23,0.6)] transition-all duration-500"
                >
                  <div className="relative flex-1 min-h-56 md:min-h-60 overflow-hidden">
                    <LabDemo slug={s.slug} c={s.accent.bright} />
                    <span className="absolute top-4 right-4 lw-mono text-[10px] text-slate-400 border border-white/10 bg-slate-950/70 px-2 py-1">
                      DT-0{i + 1}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-4 px-6 py-5 border-t border-white/10">
                    <span>
                      <span className="block font-semibold text-white leading-snug group-hover:text-[var(--dt)] transition-colors">{s.name}</span>
                      <span className="block text-sm text-slate-400 leading-relaxed mt-1">{s.short}</span>
                    </span>
                    <span aria-hidden className="shrink-0 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[var(--dt)] transition-all group-hover:bg-[var(--dt)] group-hover:text-slate-950">
                      →
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex justify-center">
          <Link to={DEEP_TECH_PATH} className="group inline-flex items-center gap-3 px-8 py-4 bg-slate-950 hover:bg-emerald-600 transition-colors">
            <span className="lw-mono text-xs tracking-[0.16em] uppercase text-white">Explore Deep Tech Engineering</span>
            <span aria-hidden className="text-emerald-400 group-hover:text-white transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
