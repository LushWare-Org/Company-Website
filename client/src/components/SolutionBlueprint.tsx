import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORY_ORDER } from "@/data/industryServices";
import { SOLUTION_BLUEPRINTS, type SolutionKey } from "@/data/solutionBlueprints";
import { HOME_CATEGORIES } from "@/components/home/homeData";
import "@/components/home/home.css";

const CATEGORY = Object.fromEntries(HOME_CATEGORIES.map((c) => [c.code, c]));
const STEP_MS = 5000;

/**
 * "How it works": the solution's workflow as an auto-playing, clickable step sequence with a console-style
 * detail panel, then the five service categories it is built from. All step panels are rendered (inactive ones
 * hidden) so the prerendered page carries the full workflow text.
 */
export default function SolutionBlueprint({ solution, className = "" }: { solution: SolutionKey; className?: string }) {
  const bp = SOLUTION_BLUEPRINTS[solution];
  const [active, setActive] = useState(0);
  // Plays in the browser (the app mounts with createRoot, not hydration), never for reduced-motion users.
  const [playing, setPlaying] = useState(
    () => typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % bp.steps.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [playing, active, bp.steps.length]);

  const select = (i: number) => {
    setActive(i);
    setPlaying(false);
  };
  const title = bp.name.charAt(0).toUpperCase() + bp.name.slice(1);

  return (
    <section aria-labelledby={`sbp-${solution}`} className={`lw-home ${className}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;500&display=swap');
        @keyframes sbp-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .sbp-fill { transform-origin: left; animation: sbp-fill ${STEP_MS}ms linear forwards; }
        @media (prefers-reduced-motion: reduce) { .sbp-fill { animation: none; transform: scaleX(1); } }
      `}</style>
      <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white">
        <div aria-hidden className="lw-grid-dark absolute inset-0" />
        <div aria-hidden className="absolute -bottom-48 -left-32 w-[620px] h-[620px] rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative px-6 sm:px-10 lg:px-14 pt-12 md:pt-16 pb-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="lw-label lw-mono text-emerald-400 mb-5">
                <span>[ How it works ]</span>
                <span className="h-px w-10 bg-emerald-500" />
                <span>{bp.steps.length} steps</span>
              </p>
              <h2 id={`sbp-${solution}`} className="lw-serif text-3xl sm:text-4xl md:text-5xl leading-[1.08] tracking-tight">
                {title}, <span className="text-emerald-400">step by step</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="self-start md:self-auto inline-flex items-center gap-3 border border-white/15 hover:border-emerald-400 px-4 py-2.5 transition-colors cursor-pointer"
              aria-label={playing ? "Pause the walkthrough" : "Play the walkthrough"}
            >
              <span className={`w-2 h-2 rounded-full ${playing ? "bg-emerald-400 lw-a-blink" : "bg-slate-500"}`} />
              <span className="lw-mono text-[11px] tracking-[0.16em] uppercase text-slate-300">{playing ? "Running" : "Paused"}</span>
              <span aria-hidden className="text-emerald-400 text-xs">{playing ? "❚❚" : "▶"}</span>
            </button>
          </div>

          {/* Steps */}
          <ol role="tablist" aria-label="Workflow steps" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {bp.steps.map((s, i) => {
              const on = i === active;
              const done = i < active;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    role="tab"
                    id={`sbp-${solution}-tab-${i}`}
                    aria-selected={on}
                    aria-controls={`sbp-${solution}-panel-${i}`}
                    onClick={() => select(i)}
                    className={`w-full text-left rounded-xl border px-4 pt-3 pb-4 transition-colors cursor-pointer ${
                      on ? "border-emerald-400/70 bg-emerald-400/[0.08]" : "border-white/10 bg-slate-950/70 hover:border-white/25"
                    }`}
                  >
                    <span className={`lw-mono text-[11px] ${on || done ? "text-emerald-400" : "text-slate-500"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={`block font-semibold mt-1 ${on ? "text-white" : "text-slate-300"}`}>{s.title}</span>
                    <span className="block text-xs text-slate-500 mt-0.5">{s.actor}</span>
                    <span className="mt-3 block h-0.5 rounded-full bg-white/10 overflow-hidden">
                      {done && <span className="block h-full bg-emerald-500/70" />}
                      {on && <span key={`${active}-${playing}`} className={`block h-full bg-emerald-400 ${playing ? "sbp-fill" : ""}`} />}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Console */}
          {bp.steps.map((s, i) => (
            <div
              key={s.title}
              id={`sbp-${solution}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`sbp-${solution}-tab-${i}`}
              hidden={i !== active}
              className="lw-ticks text-emerald-400 mt-4 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-3 border-b border-white/10">
                <span className="lw-mono text-[11px] tracking-[0.14em] uppercase text-slate-400">
                  step_{String(i + 1).padStart(2, "0")} · {s.title.toLowerCase()}
                </span>
                <span className="lw-mono text-[11px] text-slate-500">
                  {i + 1}/{bp.steps.length}
                </span>
              </div>
              <dl className="grid md:grid-cols-4">
                {[
                  { k: "Who", v: s.actor },
                  { k: "What the system does", v: s.system },
                  { k: "Automated", v: s.auto },
                  { k: "Result", v: s.output, strong: true },
                ].map((cell, j) => (
                  <div key={cell.k} className={`p-6 ${j > 0 ? "border-t md:border-t-0 md:border-l border-white/10" : ""}`}>
                    <dt className="lw-mono text-[10px] tracking-[0.18em] uppercase text-slate-500 mb-2">{cell.k}</dt>
                    <dd className={cell.strong ? "text-emerald-300 font-semibold leading-relaxed" : "text-slate-200 leading-relaxed"}>{cell.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}

          {/* Stack */}
          <div className="mt-14">
            <p className="lw-mono text-[10px] tracking-[0.18em] uppercase text-emerald-400 mb-5">What it is built from</p>
            <ul className="relative space-y-2">
              <span aria-hidden className="absolute left-[22px] top-4 bottom-4 w-px bg-gradient-to-b from-emerald-400/60 via-emerald-400/20 to-transparent" />
              {CATEGORY_ORDER.map((code) => (
                <li key={code}>
                  <Link
                    to={CATEGORY[code].path}
                    className="group relative flex items-center gap-4 md:gap-6 rounded-xl border border-white/5 hover:border-emerald-400/40 bg-slate-950/60 pl-2 pr-5 py-2.5 transition-colors"
                  >
                    <span className="lw-mono text-[11px] shrink-0 w-[30px] h-[30px] ml-[2px] rounded-full border border-emerald-400/50 bg-slate-950 text-emerald-300 flex items-center justify-center">
                      {code}
                    </span>
                    <span className="hidden sm:block w-48 shrink-0 text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">{CATEGORY[code].name}</span>
                    <span className="flex-1 text-sm text-slate-400 leading-snug">
                      <span className="sm:hidden block font-semibold text-white">{CATEGORY[code].name}</span>
                      {bp.stack[code]}
                    </span>
                    <span aria-hidden className="text-emerald-400 transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
