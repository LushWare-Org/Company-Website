import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import DeepTechIcon from "@/components/DeepTechIcon";
import { DEEP_TECH_HUB as HUB, DEEP_TECH_SERVICES } from "@/data/deepTech";
import { RD_SERVICES } from "@/data/rdServices";

/** /deep-tech: the Deep Tech category hub, linking to all six service pages. */
export default function DeepTechHub() {
  return (
    <div className="dth-root bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
        .dth-root, .dth-root * { font-family: 'DM Sans', sans-serif; }
        .dth-root .dth-serif { font-family: 'DM Serif Display', serif; }
        .dth-grid { background-image: linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px); background-size: 48px 48px; }
      `}</style>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-28 md:pt-36 pb-16 md:pb-24">
        <div aria-hidden className="dth-grid absolute inset-0 opacity-60" />
        <div aria-hidden className="absolute -top-40 left-1/3 w-[700px] h-[700px] rounded-full bg-emerald-500 opacity-[0.1] blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-slate-400">
            <ol className="flex items-center gap-2">
              <li><Link to="/" className="group"><span className="group-hover:text-white">Home</span></Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-emerald-400">Deep Tech</li>
            </ol>
          </nav>
          <div className="grid lg:grid-cols-12 gap-12 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-emerald-400 mb-5">Deep Tech</p>
              <h1 className="dth-serif text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.02] tracking-tight">
                Deep Tech <span className="text-emerald-400">Engineering</span>
              </h1>
            </div>
            <p className="lg:col-span-5 text-lg text-slate-400 leading-relaxed">{HUB.intro}</p>
          </div>
          <img
            src={HUB.image.hero}
            alt={HUB.image.alt}
            width={1600}
            height={900}
            fetchPriority="high"
            className="w-full aspect-[16/9] md:aspect-[21/9] object-cover rounded-xl border border-white/10"
          />
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────── */}
      <section aria-labelledby="dth-services" className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="max-w-3xl mb-14">
          <h2 id="dth-services" className="dth-serif text-4xl md:text-5xl text-slate-900 leading-tight mb-5">
            Six disciplines, one engineering practice
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            Each discipline has its own page with the methods we use and concrete projects you can commission. Many real systems combine several of them: vision on a robot, sensors feeding a digital twin, scientific models inside an AI assistant.
          </p>
        </div>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DEEP_TECH_SERVICES.map((s) => (
            <li key={s.slug} style={{ "--dt": s.accent.base, "--dt-bright": s.accent.bright } as CSSProperties}>
              <Link
                to={s.path}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 hover:border-[var(--dt)] hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(15,23,42,0.35)] transition-all duration-300"
              >
                <div className="relative overflow-hidden bg-slate-950">
                  <img src={s.image.hero} alt={s.image.alt} loading="lazy" width={800} height={450} className="w-full aspect-[16/9] object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 bottom-4 w-11 h-11 rounded-lg bg-slate-950/80 border border-white/15 text-[var(--dt-bright)] flex items-center justify-center">
                    <DeepTechIcon slug={s.icon} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-semibold text-slate-900 leading-snug mb-3 group-hover:text-[var(--dt)] transition-colors">{s.name}</h3>
                  <p className="text-slate-600 leading-relaxed mb-5">{s.short}</p>
                  <ul className="flex flex-wrap gap-2 mb-6">
                    {s.hero.tags.slice(0, 3).map((t) => (
                      <li key={t} className="text-[10px] font-bold uppercase tracking-wider text-slate-500 border border-slate-200 rounded-full px-3 py-1">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto text-xs font-bold uppercase tracking-[0.18em] text-[var(--dt)] inline-flex items-center gap-2">
                    Explore {s.projects.items.length} potential projects <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── PRINCIPLES ───────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-20 md:py-28">
        <div aria-hidden className="dth-grid absolute inset-0 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="dth-serif text-4xl md:text-5xl leading-tight mb-6">
              How we work on <span className="text-emerald-400">hard problems</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">Built for:</p>
            <ul className="space-y-2">
              {HUB.audiences.map((a) => (
                <li key={a} className="flex gap-3 text-slate-300">
                  <span aria-hidden className="mt-2 w-1.5 h-1.5 rotate-45 bg-emerald-400 shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {HUB.principles.map((p) => (
              <li key={p.title} className="bg-slate-950 p-8">
                <h3 className="text-lg font-semibold mb-3">{p.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── ENGAGEMENT + CTA ─────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <h2 className="dth-serif text-4xl md:text-5xl text-slate-900 leading-tight mb-12 max-w-3xl">
          Research &amp; Development services, <span className="text-emerald-600">from question to production</span>
        </h2>
        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 mb-16">
          {RD_SERVICES.map((r) => (
            <li key={r.slug} className="bg-white">
              <Link to={r.path} className="group flex h-full flex-col p-8 hover:bg-emerald-50/60 transition-colors">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700 mb-4">
                  Step {r.step} · TRL {r.trl[0]}–{r.trl[1]}
                </span>
                <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">{r.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{r.short}</p>
                <span className="mt-auto text-sm italic text-slate-400">&ldquo;{r.question}&rdquo;</span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="-mt-10 mb-16">
          <Link to="/research-development" className="group text-sm font-bold uppercase tracking-[0.18em]">
            <span className="text-emerald-700 group-hover:text-emerald-900">All Research &amp; Development services →</span>
          </Link>
        </p>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-slate-200 pt-10">
          <p className="text-lg text-slate-600 max-w-2xl">
            Looking for business software rather than R&amp;D? See{" "}
            our{" "}
            <Link to="/software-digital" className="underline underline-offset-4"><span className="text-emerald-700">Software &amp; Digital</span></Link>,{" "}
            <Link to="/ai-intelligence" className="underline underline-offset-4"><span className="text-emerald-700">AI &amp; Intelligence</span></Link> or{" "}
            <Link to="/hardware-iot" className="underline underline-offset-4"><span className="text-emerald-700">Hardware &amp; IoT</span></Link> services.
          </p>
          <Link
            to="/contact"
            className="shrink-0 px-8 py-4 bg-slate-900 hover:bg-emerald-600 text-xs font-bold uppercase tracking-[0.18em] transition-colors"
          >
            <span className="text-white">Discuss a Deep Tech Project</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
