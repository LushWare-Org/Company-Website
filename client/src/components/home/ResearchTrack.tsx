import { Link } from "react-router-dom";
import { DEEP_TECH_HUB } from "@/data/deepTech";
import { RD_SERVICES } from "@/data/rdServices";

const TRL = ["Basic principles", "Concept", "Proof of concept", "Lab validation", "Relevant environment", "Prototype demo", "Operational demo", "Qualified", "Proven in operation"];

/** R&D services on the technology readiness scale (TRL 1–9), then how we work. */
export default function ResearchTrack() {
  return (
    <section aria-labelledby="lw-track" className="relative overflow-hidden bg-[#031d15] text-white">
      <div aria-hidden className="lw-grid-dark absolute inset-0 opacity-70" />
      <div aria-hidden className="absolute -bottom-64 -left-40 w-[760px] h-[760px] rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            <p className="lw-label lw-mono text-emerald-400 mb-6">
              <span>[ 04 ]</span>
              <span className="h-px w-10 bg-emerald-500" />
              <span>Research &amp; Development</span>
            </p>
            <h2 id="lw-track" className="lw-serif text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
              From research question <span className="text-emerald-400">to production system.</span>
            </h2>
          </div>
          <p className="lg:col-span-4 text-emerald-100/60 text-lg leading-relaxed">
            Four R&amp;D services move an idea up the technology readiness scale. Start at the stage you are in; every stage ends with evidence and a recommendation.
          </p>
        </div>

        {/* TRL track */}
        <div data-reveal className="mb-20">
          <div className="hidden md:grid grid-cols-9 border-b border-white/15 pb-3 mb-2">
            {TRL.map((label, i) => (
              <div key={label} className="pr-2">
                <p className="lw-mono text-xs text-emerald-400">TRL {i + 1}</p>
                <p className="text-[11px] text-emerald-100/50 leading-tight mt-1">{label}</p>
              </div>
            ))}
          </div>
          <ol>
            {RD_SERVICES.map((r, i) => (
              <li key={r.slug} className="border-b border-white/10">
                <Link to={r.path} className="group block py-5">
                  <div className="grid grid-cols-9 mb-3">
                    <div
                      className="lw-bar h-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-300 group-hover:from-emerald-400 group-hover:to-white"
                      style={{ gridColumn: `${r.trl[0]} / ${r.trl[1] + 1}`, transitionDelay: `${150 + i * 150}ms` }}
                    />
                  </div>
                  <div className="flex flex-col md:flex-row md:items-baseline gap-x-6 gap-y-1">
                    <span className="lw-mono text-[11px] text-emerald-400 shrink-0 w-32">
                      Step {r.step} · TRL {r.trl[0]}–{r.trl[1]}
                    </span>
                    <span className="text-lg font-semibold text-white group-hover:text-emerald-300 transition-colors">{r.name}</span>
                    <span className="text-emerald-100/50 italic md:ml-auto">&ldquo;{r.question}&rdquo;</span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <Link to="/research-development" className="group inline-flex items-center gap-3">
              <span className="lw-mono text-xs tracking-[0.16em] uppercase text-emerald-300 group-hover:text-white transition-colors">All R&amp;D services</span>
              <span aria-hidden className="text-emerald-300 transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        {/* Principles */}
        <h3 className="lw-mono text-[11px] tracking-[0.18em] uppercase text-emerald-100/50 mb-6">How we work on hard problems</h3>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {DEEP_TECH_HUB.principles.map((p, i) => (
            <li key={p.title} className="bg-[#031d15] p-7 md:p-8">
              <span className="lw-mono text-xs text-emerald-400">P{i + 1}</span>
              <h4 className="text-lg font-semibold mt-4 mb-3">{p.title}</h4>
              <p className="text-sm text-emerald-100/55 leading-relaxed">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
