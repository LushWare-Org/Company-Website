import { Link } from "react-router-dom";
import { WORK_PROJECTS } from "@/data/work";

const CASE_STUDIES: Record<string, string> = {
  meetmemaldives: "/case-studies/meet-me-maldives",
  yomaldives: "/case-studies/yo-maldives",
};

/** Real delivered projects (src/data/work.ts) in a horizontal, snap-scrolling strip. */
export default function ShippedWork() {
  return (
    <section aria-labelledby="lw-work" className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-24 md:pt-32 pb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="lw-label lw-mono text-emerald-700 mb-6">
              <span>[ 05 ]</span>
              <span className="h-px w-10 bg-emerald-600" />
              <span>Shipped</span>
            </p>
            <h2 id="lw-work" className="lw-serif text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight text-slate-900">
              Software already <span className="text-emerald-600">running for clients.</span>
            </h2>
          </div>
          <Link to="/work" className="group inline-flex items-center gap-3 shrink-0">
            <span className="lw-mono text-xs tracking-[0.16em] uppercase text-slate-900 group-hover:text-emerald-700 transition-colors">
              All {WORK_PROJECTS.length} projects
            </span>
            <span aria-hidden className="text-emerald-600 transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      <ul className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-6 pb-24 md:pb-32 scroll-px-6 [scrollbar-width:thin] lg:px-[max(1.5rem,calc((100vw_-_80rem)/2_+_1.5rem))] lg:scroll-px-[max(1.5rem,calc((100vw_-_80rem)/2_+_1.5rem))]">
        {WORK_PROJECTS.map((p, i) => {
          const internal = CASE_STUDIES[p.id];
          const body = (
            <>
              <div className="relative overflow-hidden rounded-xl bg-slate-100 aspect-[4/3]">
                <img
                  src={p.image}
                  alt={`${p.client}: ${p.name}`}
                  loading="lazy"
                  width={640}
                  height={480}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 lw-mono text-[10px] bg-white/90 text-slate-700 px-2 py-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {internal && (
                  <span className="absolute top-3 right-3 lw-mono text-[10px] bg-emerald-600 text-white px-2 py-1">Case study</span>
                )}
              </div>
              <p className="lw-mono text-[11px] tracking-[0.14em] uppercase text-slate-400 mt-5">{p.client}</p>
              <p className="text-lg font-semibold text-slate-900 mt-1 group-hover:text-emerald-700 transition-colors">{p.name}</p>
            </>
          );
          return (
            <li key={p.id} className="snap-start shrink-0 w-[78vw] sm:w-[340px]">
              {internal ? (
                <Link to={internal} className="group block">
                  {body}
                </Link>
              ) : (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="group block">
                  {body}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
