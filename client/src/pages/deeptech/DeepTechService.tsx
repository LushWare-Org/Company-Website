import { useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import InquiryForm from "@/components/InquiryForm";
import QuestionItem from "@/components/QuestionItem";
import { getRouteFaq } from "@/data/faq";
import { PAGE_LINKS, type PagePath } from "@/data/links";
import { DEEP_TECH_PATH, getDeepTechService, type DeepTechService as Service, type SignatureKind } from "@/data/deepTech";
import { RD_SERVICES } from "@/data/rdServices";
import NotFoundPage from "@/pages/NotFoundPage";

/* Accent colours come from the service data through CSS variables:
   --dt (on light), --dt-bright (on dark), --dt-soft (tints). */
const accentVars = (s: Service) =>
  ({ "--dt": s.accent.base, "--dt-bright": s.accent.bright, "--dt-soft": s.accent.soft }) as CSSProperties;

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg className={`w-4 h-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const Badge = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className={`h-px w-8 ${dark ? "bg-[var(--dt-bright)]" : "bg-[var(--dt)]"}`} />
    <span
      className={`px-3 py-1 border text-[10px] font-bold tracking-[0.22em] uppercase ${
        dark ? "border-[var(--dt-bright)] text-[var(--dt-bright)]" : "border-[var(--dt)] text-[var(--dt)]"
      }`}
    >
      {children}
    </span>
  </div>
);

/* ── Signature sections: one layout per service ─────────────────── */
type Steps = Service["signature"]["steps"];

function Pipeline({ steps }: { steps: Steps }) {
  return (
    <ol className="relative grid gap-6 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
      <div aria-hidden className="hidden lg:block absolute top-6 left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-[var(--dt-bright)] to-transparent opacity-60" />
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex flex-col lg:items-center lg:text-center">
          <span className="relative z-10 w-12 h-12 rounded-full border-2 border-[var(--dt-bright)] bg-slate-950 flex items-center justify-center text-sm font-bold text-[var(--dt-bright)] shadow-[0_0_24px_var(--dt-bright)] mb-5">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

function Maturity({ steps }: { steps: Steps }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-end lg:min-h-[var(--h)]"
          style={{ "--h": `${200 + i * 60}px` } as CSSProperties}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--dt-bright)] mb-3">Level {i + 1}</span>
          <div className="h-1 mb-5 bg-[var(--dt-bright)]" style={{ width: `${(i + 1) * 20}%` }} />
          <h3 className="text-xl font-semibold text-white mb-2">{s.title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

function Fusion({ steps }: { steps: Steps }) {
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((s) => (
          <li key={s.title} className="border border-[var(--dt-bright)]/30 bg-white/[0.03] p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ul>
      <div aria-hidden className="hidden lg:grid grid-cols-5 h-14">
        {steps.map((s) => (
          <div key={s.title} className="mx-auto w-px h-full bg-gradient-to-b from-[var(--dt-bright)] to-transparent" />
        ))}
      </div>
      <div className="mt-6 lg:mt-0 rounded-2xl border border-[var(--dt-bright)] bg-[var(--dt-bright)]/10 p-6 md:p-8 text-center shadow-[0_0_60px_-20px_var(--dt-bright)]">
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--dt-bright)] mb-2">Shared representation</p>
        <p className="text-white text-lg md:text-xl">Aligned embeddings that power search, question answering, extraction and agents across every modality.</p>
      </div>
    </div>
  );
}

function Spectrum({ steps }: { steps: Steps }) {
  return (
    <div>
      <div className="hidden lg:flex justify-between text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 mb-3">
        <span>Physics-based</span>
        <span>Data-driven</span>
      </div>
      <div aria-hidden className="hidden lg:block relative h-2 rounded-full bg-gradient-to-r from-[var(--dt-bright)] via-emerald-400 to-sky-400 mb-10">
        {steps.map((s, i) => (
          <span
            key={s.title}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-slate-950 border-2 border-white"
            style={{ left: `${10 + i * 20}%` }}
          />
        ))}
      </div>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((s) => (
          <li key={s.title} className="border-t-2 border-[var(--dt-bright)] bg-white/[0.03] p-6">
            <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Layers({ steps }: { steps: Steps }) {
  return (
    <ol className="flex flex-col-reverse gap-3 max-w-5xl mx-auto">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="grid sm:grid-cols-[200px_1fr] gap-2 sm:gap-8 items-center border border-[var(--dt-bright)]/25 bg-gradient-to-r from-[var(--dt-bright)]/[0.12] to-transparent px-6 py-5 rounded-lg sm:ml-[var(--o)] sm:mr-[var(--o)]"
          style={{ "--o": `${(steps.length - 1 - i) * 1.5}%` } as CSSProperties}
        >
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-[var(--dt-bright)]">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-lg font-semibold text-white">{s.title}</h3>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

function Loop({ steps }: { steps: Steps }) {
  const n = steps.length;
  return (
    <>
      {/* Desktop: nodes on a circle around the loop */}
      <div className="hidden lg:block relative mx-auto w-[820px] h-[620px]">
        <svg aria-hidden className="absolute inset-0 w-full h-full" viewBox="0 0 820 620">
          <circle cx="410" cy="310" r="215" fill="none" stroke="var(--dt-bright)" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="6 10" />
          {steps.map((_, i) => {
            const a = ((i + 0.5) / n) * Math.PI * 2 - Math.PI / 2;
            const x = 410 + Math.cos(a) * 215;
            const y = 310 + Math.sin(a) * 215;
            const d = a + Math.PI / 2;
            return <path key={i} d={`M${x - Math.cos(d - 0.5) * 12} ${y - Math.sin(d - 0.5) * 12}L${x} ${y}L${x - Math.cos(d + 0.5) * 12} ${y - Math.sin(d + 0.5) * 12}`} fill="none" stroke="var(--dt-bright)" strokeWidth="2.5" />;
          })}
        </svg>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-[var(--dt-bright)] bg-[var(--dt-bright)]/10 flex items-center justify-center text-center shadow-[0_0_80px_-10px_var(--dt-bright)]">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--dt-bright)] leading-relaxed">
            Sense
            <br />
            Think
            <br />
            Act
          </span>
        </div>
        {steps.map((s, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          return (
            <div
              key={s.title}
              className="absolute w-56 -translate-x-1/2 -translate-y-1/2 border border-white/10 bg-slate-950/95 p-4 rounded-lg"
              style={{ left: 410 + Math.cos(a) * 250, top: 310 + Math.sin(a) * 235 }}
            >
              <h3 className="text-base font-semibold text-white mb-1">{s.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{s.text}</p>
            </div>
          );
        })}
      </div>
      {/* Mobile and tablet: a numbered list */}
      <ol className="lg:hidden grid gap-4 sm:grid-cols-2">
        {steps.map((s, i) => (
          <li key={s.title} className="border border-white/10 bg-white/[0.03] p-6 rounded-lg">
            <span className="text-xs font-bold text-[var(--dt-bright)]">{String(i + 1).padStart(2, "0")} ↻</span>
            <h3 className="text-lg font-semibold text-white mt-2 mb-2">{s.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

const SIGNATURE: Record<SignatureKind, (p: { steps: Steps }) => React.ReactElement> = {
  pipeline: Pipeline,
  maturity: Maturity,
  fusion: Fusion,
  spectrum: Spectrum,
  layers: Layers,
  loop: Loop,
};

/* ── Page ───────────────────────────────────────────────────────── */
export default function DeepTechService({ slug }: { slug: string }) {
  const s = getDeepTechService(slug);
  const [showForm, setShowForm] = useState(false);
  if (!s) return <NotFoundPage />;

  const Signature = SIGNATURE[s.signature.kind];
  const faq = getRouteFaq(s.path);
  const related = s.related.filter((p): p is PagePath => p in PAGE_LINKS);

  return (
    <div style={accentVars(s)} className="dt-root bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
        .dt-root, .dt-root * { font-family: 'DM Sans', sans-serif; }
        .dt-root .dt-serif { font-family: 'DM Serif Display', serif; }
        .dt-fade { animation: dt-fade 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .dt-fade:nth-child(2) { animation-delay: 0.08s; }
        .dt-fade:nth-child(3) { animation-delay: 0.16s; }
        .dt-fade:nth-child(4) { animation-delay: 0.24s; }
        .dt-fade:nth-child(5) { animation-delay: 0.32s; }
        @keyframes dt-fade { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .dt-fade { animation: none; } }
        .dt-grid { background-image: linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px); background-size: 48px 48px; }
      `}</style>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-28 md:pt-32 pb-16 md:pb-24">
        <div aria-hidden className="dt-grid absolute inset-0 opacity-60" />
        <div aria-hidden className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[var(--dt-bright)] opacity-[0.12] blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="dt-fade mb-8 text-xs text-slate-400">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link to="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden>/</li>
                <li><Link to={DEEP_TECH_PATH} className="hover:text-white">Deep Tech</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-[var(--dt-bright)]">{s.name}</li>
              </ol>
            </nav>
            <h1 className="dt-fade dt-serif text-4xl sm:text-5xl xl:text-6xl font-normal leading-[1.05] tracking-tight mb-6">{s.name}</h1>
            <p className="dt-fade dt-serif text-2xl sm:text-3xl text-slate-300 leading-snug mb-6">
              {s.hero.headline} <span className="text-[var(--dt-bright)]">{s.hero.highlight}</span>
            </p>
            <p className="dt-fade text-lg text-slate-400 leading-relaxed max-w-xl mb-8">{s.hero.description}</p>
            <ul className="dt-fade flex flex-wrap gap-2 mb-10" aria-label="Core techniques">
              {s.hero.tags.map((t) => (
                <li key={t} className="text-[10px] font-bold uppercase tracking-widest border border-white/20 text-slate-300 px-3 py-1.5">
                  {t}
                </li>
              ))}
            </ul>
            <div className="dt-fade flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="group relative cursor-pointer overflow-hidden px-8 py-4 bg-[var(--dt-bright)] text-slate-950 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-3 transition-shadow hover:shadow-[0_10px_40px_-8px_var(--dt-bright)]"
              >
                {s.hero.cta}
                <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
              </button>
              <a href="#projects" className="px-8 py-4 border border-white/30 hover:border-white text-xs font-bold uppercase tracking-[0.18em] transition-colors">
                See Potential Projects
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 border border-[var(--dt-bright)]/30 rounded-2xl" />
              <img
                src={s.image.hero}
                alt={s.image.alt}
                width={1600}
                height={900}
                fetchPriority="high"
                className="relative w-full aspect-[16/9] object-cover rounded-xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ─────────────────────────────────────── */}
      <section aria-labelledby="dt-overview" className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit">
          <Badge>Overview</Badge>
          <h2 id="dt-overview" className="dt-serif text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-[1.1] tracking-tight mb-6">
            {s.overview.heading}
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">{s.overview.intro}</p>
        </div>
        <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
          {s.overview.blocks.map((b, i) => (
            <div key={b.title} className="py-8 grid sm:grid-cols-[180px_1fr] gap-3 sm:gap-8">
              <h3 className="flex items-baseline gap-3 text-lg font-semibold text-slate-900">
                <span className="dt-serif italic text-[var(--dt)] text-xl">{String(i + 1).padStart(2, "0")}</span>
                {b.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SIGNATURE ────────────────────────────────────── */}
      <section aria-labelledby="dt-signature" className="relative overflow-hidden bg-slate-950 py-20 md:py-28">
        <div aria-hidden className="dt-grid absolute inset-0 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <Badge dark>{s.signature.badge}</Badge>
            <h2 id="dt-signature" className="dt-serif text-3xl sm:text-4xl md:text-5xl text-white leading-[1.1] tracking-tight mb-5">
              {s.signature.heading}
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed">{s.signature.intro}</p>
          </div>
          <Signature steps={s.signature.steps} />
        </div>
      </section>

      {/* ── CAPABILITIES ─────────────────────────────────── */}
      <section aria-labelledby="dt-capabilities" className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="max-w-3xl mb-14">
          <Badge>Capabilities</Badge>
          <h2 id="dt-capabilities" className="dt-serif text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-[1.1] tracking-tight mb-5">
            {s.capabilities.heading}
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">{s.capabilities.intro}</p>
        </div>
        <div className="grid gap-px bg-slate-200 border border-slate-200 md:grid-cols-2 lg:grid-cols-3">
          {s.capabilities.groups.map((g) => (
            <div key={g.title} className="bg-white p-8 hover:bg-[var(--dt-soft)] transition-colors duration-300">
              <h3 className="text-lg font-semibold text-slate-900 mb-5">{g.title}</h3>
              <ul className="space-y-2.5">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-700 leading-relaxed">
                    <span aria-hidden className="mt-2 w-1.5 h-1.5 shrink-0 rotate-45 bg-[var(--dt)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── POTENTIAL PROJECTS ───────────────────────────── */}
      <section id="projects" aria-labelledby="dt-projects" className="scroll-mt-24 bg-[var(--dt-soft)] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl">
              <Badge>Projects & Applications</Badge>
              <h2 id="dt-projects" className="dt-serif text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-[1.1] tracking-tight mb-5">
                {s.projects.heading}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">{s.projects.intro}</p>
            </div>
            <p className="text-sm text-slate-500 max-w-xs">
              These are examples of work you can commission, not past client results.
            </p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.projects.items.map((p, i) => (
              <li
                key={p.name}
                className="group relative bg-white border border-slate-200 p-7 rounded-xl hover:border-[var(--dt)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.25)] transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold text-slate-300 tracking-widest">{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden className="h-0.5 w-8 bg-[var(--dt)] transition-all duration-300 group-hover:w-14" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-3">{p.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── SECTORS + ENGAGEMENT ─────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-4">
          <Badge>Where It Applies</Badge>
          <h2 className="dt-serif text-3xl md:text-4xl text-slate-900 leading-tight mb-6">Sectors we build for</h2>
          <ul className="flex flex-wrap gap-2">
            {s.sectors.map((sec) => (
              <li key={sec} className="text-sm text-slate-700 border border-slate-300 px-3 py-1.5 rounded-full">
                {sec}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-8">
          <Badge>Research &amp; Development</Badge>
          <h2 className="dt-serif text-3xl md:text-4xl text-slate-900 leading-tight mb-8">From research question to production, in four R&amp;D services</h2>
          <ol className="grid sm:grid-cols-2 gap-px bg-slate-200 border border-slate-200">
            {RD_SERVICES.map((r) => (
              <li key={r.slug} className="bg-white">
                <Link to={r.path} className="group flex h-full flex-col p-7 hover:bg-[var(--dt-soft)] transition-colors">
                  <span className="w-9 h-9 border border-[var(--dt)] flex items-center justify-center text-sm font-bold text-[var(--dt)] mb-5">{r.step}</span>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-[var(--dt)] transition-colors">{r.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{r.areas[s.slug]}</p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── INSIGHTS + RELATED ───────────────────────────── */}
      <section aria-labelledby="dt-insights" className="max-w-7xl mx-auto px-6 pb-20 md:pb-28">
        <Badge>Insights</Badge>
        <h2 id="dt-insights" className="dt-serif text-3xl md:text-4xl text-slate-900 leading-tight mb-10">
          Further reading on {s.name.split(" & ")[0].toLowerCase()}
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {s.articles.map((a) => (
            <Link key={a.slug} to={`/blog/${a.slug}`} className="group grid sm:grid-cols-[200px_1fr] gap-5 border border-slate-200 rounded-xl overflow-hidden hover:border-[var(--dt)] transition-colors">
              <img src={`/blog/${a.slug}.webp`} alt="" loading="lazy" width={400} height={225} className="w-full h-full min-h-[140px] object-cover" />
              <div className="p-5 sm:pl-0">
                <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-2 group-hover:text-[var(--dt)] transition-colors">{a.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{a.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
        <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400 mb-5">Related services</h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {related.map((p) => (
            <li key={p}>
              <Link to={p} className="group flex h-full flex-col border-t-2 border-slate-200 hover:border-[var(--dt)] pt-4 transition-colors">
                <span className="font-semibold text-slate-900 group-hover:text-[var(--dt)] transition-colors flex items-center gap-2">
                  {PAGE_LINKS[p].name}
                  <Arrow className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </span>
                <span className="text-sm text-slate-500 leading-relaxed mt-1">{PAGE_LINKS[p].desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      {faq.length > 0 && (
        <section aria-labelledby="dt-faq" className="max-w-4xl mx-auto px-6 pb-20 md:pb-28">
          <Badge>FAQ</Badge>
          <h2 id="dt-faq" className="dt-serif text-3xl md:text-4xl text-slate-900 leading-tight mb-8">
            Questions about {s.name.toLowerCase()}
          </h2>
          <div>
            {faq.map((q, i) => (
              <QuestionItem key={q.question} question={q.question} answer={q.answer} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-20 md:py-24">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,var(--dt-bright),transparent_45%)] opacity-20" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <h2 className="dt-serif text-3xl sm:text-4xl md:text-5xl leading-tight mb-6">
            Have a hard problem in <span className="text-[var(--dt-bright)]">{s.name.split(" & ")[0].toLowerCase()}</span>?
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
            Describe what you need to detect, simulate, understand or automate. We will review it with an engineer and propose a feasibility study, typically starting with a sample of your own data.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="cursor-pointer px-8 py-4 bg-[var(--dt-bright)] text-slate-950 text-xs font-bold uppercase tracking-[0.18em] hover:shadow-[0_10px_40px_-8px_var(--dt-bright)] transition-shadow"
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
                  industry="Deep Tech"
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
