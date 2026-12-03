import { useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import InquiryForm from "@/components/InquiryForm";
import QuestionItem from "@/components/QuestionItem";
import DeepTechIcon from "@/components/DeepTechIcon";
import { getRouteFaq } from "@/data/faq";
import { DEEP_TECH_SERVICES } from "@/data/deepTech";
import { getRDService, RD_SERVICES, type RDService as Service } from "@/data/rdServices";
import NotFoundPage from "@/pages/NotFoundPage";

const TRL_LABELS = [
  "Basic principles",
  "Concept formulated",
  "Proof of concept",
  "Lab validation",
  "Relevant environment",
  "Prototype demonstrated",
  "Operational demo",
  "System qualified",
  "Proven in operation",
];

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg className={`w-4 h-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const Badge = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className={`h-px w-8 ${dark ? "bg-emerald-400" : "bg-emerald-600"}`} />
    <span
      className={`px-3 py-1 border text-[10px] font-bold tracking-[0.22em] uppercase ${
        dark ? "border-emerald-400 text-emerald-400" : "border-emerald-600 text-emerald-700"
      }`}
    >
      {children}
    </span>
  </div>
);

/** Technology Readiness Level scale with this service's range highlighted. */
function TrlScale({ range }: { range: [number, number] }) {
  const [from, to] = range;
  return (
    <figure aria-label={`Covers technology readiness levels ${from} to ${to}`}>
      <ol className="grid grid-cols-9 gap-1.5 items-end">
        {TRL_LABELS.map((label, i) => {
          const level = i + 1;
          const on = level >= from && level <= to;
          return (
            <li key={label} className="flex flex-col items-center gap-2">
              <span
                className={`w-full rounded-sm transition-all ${on ? "bg-emerald-400 shadow-[0_0_16px_#34d399]" : "bg-white/10"}`}
                style={{ height: `${18 + level * 7}px` }}
              />
              <span className={`text-[11px] font-bold ${on ? "text-emerald-300" : "text-slate-500"}`}>{level}</span>
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-3">
        <span className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-slate-500">
          <span>← Research</span>
          <span>Operation →</span>
        </span>
        <span className="block mt-4 text-sm text-slate-300">
          <strong className="text-emerald-300">TRL {from}–{to}</strong>: {TRL_LABELS[from - 1]} → {TRL_LABELS[to - 1]}
        </span>
      </figcaption>
    </figure>
  );
}

/** The four R&D services as one pipeline, current step highlighted. */
function Pipeline({ current }: { current: Service }) {
  return (
    <nav aria-label="R&D services pipeline">
      <ol className="grid gap-3 md:grid-cols-4">
        {RD_SERVICES.map((s) => {
          const on = s.slug === current.slug;
          return (
            <li key={s.slug}>
              <Link
                to={s.path}
                aria-current={on ? "page" : undefined}
                className={`group flex h-full flex-col border p-5 transition-colors ${
                  on ? "border-emerald-600 bg-emerald-50" : "border-slate-200 hover:border-emerald-400"
                }`}
              >
                <span className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-2 ${on ? "text-emerald-700" : "text-slate-400"}`}>
                  Step {s.step} · TRL {s.trl[0]}–{s.trl[1]}
                </span>
                <span className={`font-semibold leading-snug ${on ? "text-emerald-900" : "text-slate-900 group-hover:text-emerald-700"}`}>{s.name}</span>
                <span className="text-sm text-slate-500 mt-1 italic">&ldquo;{s.question}&rdquo;</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default function RDService({ slug }: { slug: string }) {
  const s = getRDService(slug);
  const [showForm, setShowForm] = useState(false);
  if (!s) return <NotFoundPage />;

  const faq = getRouteFaq(s.path);
  const next = RD_SERVICES.find((r) => r.step === s.step + 1);

  return (
    <div className="rd-root bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
        .rd-root, .rd-root * { font-family: 'DM Sans', sans-serif; }
        .rd-root .rd-serif { font-family: 'DM Serif Display', serif; }
        .rd-fade { animation: rd-fade 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .rd-fade:nth-child(2) { animation-delay: 0.08s; }
        .rd-fade:nth-child(3) { animation-delay: 0.16s; }
        .rd-fade:nth-child(4) { animation-delay: 0.24s; }
        @keyframes rd-fade { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .rd-fade { animation: none; } }
        .rd-grid { background-image: linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px); background-size: 48px 48px; }
      `}</style>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-28 md:pt-32 pb-16 md:pb-24">
        <div aria-hidden className="rd-grid absolute inset-0 opacity-60" />
        <div aria-hidden className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-emerald-500 opacity-[0.1] blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="rd-fade mb-8 text-xs text-slate-400">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link to="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden>/</li>
                <li><Link to="/research-development" className="group"><span className="group-hover:text-white">Research &amp; Development</span></Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-emerald-400">{s.name}</li>
              </ol>
            </nav>
            <p className="rd-fade text-[11px] font-bold uppercase tracking-[0.3em] text-emerald-400 mb-4">
              Research &amp; Development · Step {s.step} of {RD_SERVICES.length}
            </p>
            <h1 className="rd-fade rd-serif text-4xl sm:text-5xl xl:text-6xl font-normal leading-[1.05] tracking-tight mb-6">{s.name}</h1>
            <p className="rd-fade rd-serif text-2xl sm:text-3xl text-slate-300 leading-snug mb-6">
              {s.hero.headline} <span className="text-emerald-400">{s.hero.highlight}</span>
            </p>
            <p className="rd-fade text-lg text-slate-400 leading-relaxed max-w-2xl mb-10">{s.hero.description}</p>
            <div className="rd-fade flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="group cursor-pointer px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-3 transition-colors"
              >
                {s.hero.cta}
                <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
              </button>
              <a href="#deliverables" className="px-8 py-4 border border-white/30 hover:border-white text-xs font-bold uppercase tracking-[0.18em] transition-colors">
                What You Receive
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-8">
            <img
              src={s.image.hero}
              alt={s.image.alt}
              width={1600}
              height={900}
              fetchPriority="high"
              className="w-full aspect-[16/9] object-cover rounded-xl border border-white/10"
            />
            <div className="border border-white/10 bg-white/[0.03] rounded-xl p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 mb-5">Technology Readiness Level</p>
              <TrlScale range={s.trl} />
            </div>
          </div>
        </div>
      </section>

      {/* ── PIPELINE ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-16">
        <Pipeline current={s} />
      </section>

      {/* ── OVERVIEW ─────────────────────────────────────── */}
      <section aria-labelledby="rd-overview" className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <Badge>Overview</Badge>
          <h2 id="rd-overview" className="rd-serif text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-[1.1] tracking-tight mb-8">
            {s.overview.heading}
          </h2>
          <div className="space-y-5 text-lg text-slate-600 leading-relaxed">
            {s.overview.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </div>
        <aside className="lg:col-span-5 h-fit lg:sticky lg:top-32 bg-emerald-50 border border-emerald-100 p-8">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700 mb-5">When you need it</h3>
          <ul className="space-y-3">
            {s.overview.whenYouNeedIt.map((w) => (
              <li key={w} className="flex gap-3 text-slate-700 leading-relaxed">
                <span aria-hidden className="mt-2 w-1.5 h-1.5 shrink-0 rotate-45 bg-emerald-600" />
                {w}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      {/* ── METHOD ───────────────────────────────────────── */}
      <section aria-labelledby="rd-method" className="relative overflow-hidden bg-slate-950 text-white py-20 md:py-28">
        <div aria-hidden className="rd-grid absolute inset-0 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <Badge dark>Method</Badge>
            <h2 id="rd-method" className="rd-serif text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight mb-5">{s.method.heading}</h2>
            <p className="text-lg text-slate-400 leading-relaxed">{s.method.intro}</p>
          </div>
          <ol className="grid gap-px bg-white/10 border border-white/10 md:grid-cols-2 lg:grid-cols-3">
            {s.method.steps.map((m, i) => (
              <li key={m.title} className="bg-slate-950 p-8">
                <span className="rd-serif italic text-3xl text-emerald-400">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-lg font-semibold mt-4 mb-2">{m.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── DELIVERABLES ─────────────────────────────────── */}
      <section id="deliverables" aria-labelledby="rd-deliverables" className="scroll-mt-24 max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="max-w-3xl mb-14">
          <Badge>Deliverables</Badge>
          <h2 id="rd-deliverables" className="rd-serif text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-[1.1] tracking-tight">
            What you receive
          </h2>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {s.deliverables.map((d) => (
            <li key={d.title} className="group border border-slate-200 rounded-xl p-7 hover:border-emerald-400 hover:-translate-y-1 transition-all duration-300">
              <span aria-hidden className="block h-0.5 w-8 bg-emerald-600 mb-5 transition-all duration-300 group-hover:w-14" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{d.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{d.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── ACROSS DEEP TECH AREAS ───────────────────────── */}
      <section aria-labelledby="rd-areas" className="bg-slate-50 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <Badge>Across Deep Tech</Badge>
            <h2 id="rd-areas" className="rd-serif text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-[1.1] tracking-tight mb-5">
              Applied to every deep tech discipline
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">The same research discipline, applied to the questions each technology raises.</p>
          </div>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DEEP_TECH_SERVICES.map((d) => (
              <li key={d.slug} style={{ "--dt": d.accent.base } as CSSProperties}>
                <Link
                  to={d.path}
                  className="group flex h-full flex-col bg-white border border-slate-200 rounded-xl p-7 hover:border-[var(--dt)] transition-colors"
                >
                  <span className="w-10 h-10 rounded-lg border border-slate-200 text-[var(--dt)] flex items-center justify-center mb-5">
                    <DeepTechIcon slug={d.icon} />
                  </span>
                  <h3 className="font-semibold text-slate-900 group-hover:text-[var(--dt)] transition-colors mb-2">{d.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.areas[d.slug]}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── WHO + ENGAGEMENT ─────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-4">
          <Badge>Who It&apos;s For</Badge>
          <ul className="space-y-3">
            {s.audiences.map((a) => (
              <li key={a} className="flex gap-3 text-lg text-slate-700">
                <span aria-hidden className="mt-2.5 w-1.5 h-1.5 shrink-0 rotate-45 bg-emerald-600" />
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-8">
          <Badge>Engagement</Badge>
          <dl className="divide-y divide-slate-200 border-y border-slate-200">
            {s.engagement.map((e) => (
              <div key={e.label} className="grid sm:grid-cols-[200px_1fr] gap-2 py-5">
                <dt className="text-sm font-bold uppercase tracking-[0.15em] text-slate-400">{e.label}</dt>
                <dd className="text-slate-700">{e.value}</dd>
              </div>
            ))}
          </dl>
          {next && (
            <Link to={next.path} className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-emerald-700 hover:text-emerald-900">
              Next stage: {next.name}
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      {faq.length > 0 && (
        <section aria-labelledby="rd-faq" className="max-w-4xl mx-auto px-6 pb-20 md:pb-28">
          <Badge>FAQ</Badge>
          <h2 id="rd-faq" className="rd-serif text-3xl md:text-4xl text-slate-900 leading-tight mb-8">
            Questions about {s.name.toLowerCase()}
          </h2>
          {faq.map((q, i) => (
            <QuestionItem key={q.question} question={q.question} answer={q.answer} index={i} />
          ))}
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-20 md:py-24">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#10b981,transparent_45%)] opacity-20" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-emerald-400 mb-5">&ldquo;{s.question}&rdquo;</p>
          <h2 className="rd-serif text-3xl sm:text-4xl md:text-5xl leading-tight mb-6">Tell us about your research challenge</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
            Describe the problem, the data you have and the decision you need to make. An engineer will review it and propose how to start.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="cursor-pointer px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold uppercase tracking-[0.18em] transition-colors"
            >
              {s.hero.cta}
            </button>
            <Link to="/contact" className="px-8 py-4 border border-white/30 hover:border-white text-xs font-bold uppercase tracking-[0.18em] transition-colors">
              Book a Call
            </Link>
          </div>
        </div>
      </section>

      {showForm &&
        createPortal(
          <div className="fixed inset-0 z-999 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm" onClick={() => setShowForm(false)} />
            <div data-lenis-prevent className="relative w-full max-w-2xl max-h-[94vh] overflow-y-auto bg-white shadow-[0_40px_100px_rgba(0,0,0,0.2)]">
              <div className="p-6 sm:p-8 lg:p-14">
                <InquiryForm
                  inquiryType="solution"
                  topic={s.name}
                  industry="Research & Development"
                  onSuccess={() => setShowForm(false)}
                  onClose={() => setShowForm(false)}
                  showCloseButton={true}
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
