import { Link } from "react-router-dom";
import QuestionItem from "@/components/QuestionItem";
import { CATEGORIES, getCategory, type CategorySlug } from "@/data/categories";
import { DEEP_TECH_PATH } from "@/data/deepTech";
import { PAGE_LINKS } from "@/data/links";

/** Every service category (Deep Tech first), used for the "other categories" links. */
const ALL_CATEGORIES = [
  {
    path: DEEP_TECH_PATH,
    name: "Deep Tech Engineering",
    desc: "Computer vision, digital twins, multimodal AI, scientific computing, edge AI and robotics.",
    image: "/hero6/deep-tech.webp",
  },
  ...CATEGORIES.map((c) => ({ path: c.path, name: c.name, desc: c.short, image: c.image.hero })),
];

/** /research-development, /ai-intelligence, /hardware-iot, /software-digital: service category hubs. */
export default function CategoryHub({ slug }: { slug: CategorySlug }) {
  const c = getCategory(slug);
  const others = ALL_CATEGORIES.filter((o) => o.path !== c.path);

  return (
    <div className="ch-root bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
        .ch-root, .ch-root * { font-family: 'DM Sans', sans-serif; }
        .ch-root .ch-serif { font-family: 'DM Serif Display', serif; }
        .ch-grid { background-image: linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px); background-size: 48px 48px; }
      `}</style>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 md:pt-36 pb-16 md:pb-24">
        <div aria-hidden className="absolute -top-32 -right-32 w-[620px] h-[620px] rounded-full bg-emerald-100 opacity-60 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="mb-8 text-xs text-stone-500">
              <ol className="flex items-center gap-2">
                <li><Link to="/" className="group"><span className="group-hover:text-emerald-700">Home</span></Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-emerald-700">{c.name}</li>
              </ol>
            </nav>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-emerald-700 mb-5">LushWare Services</p>
            <h1 className="ch-serif text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.02] tracking-tight text-stone-900 mb-8">
              {c.title[0]} <span className="text-emerald-600">{c.title[1]}</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-600 leading-relaxed max-w-2xl mb-10">{c.intro}</p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#services"
                className="group px-8 py-4 border border-stone-900 hover:bg-stone-900 text-xs font-bold uppercase tracking-[0.18em] transition-colors"
              >
                <span className="text-stone-900 group-hover:text-white transition-colors">Explore {c.services.items.length} services</span>
              </a>
              <Link
                to="/contact"
                className="px-8 py-4 bg-stone-900 hover:bg-emerald-600 text-xs font-bold uppercase tracking-[0.18em] transition-colors"
              >
                <span className="text-white">{c.cta}</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={c.image.hero}
              alt={c.image.alt}
              width={1000}
              height={1250}
              fetchPriority="high"
              className="w-full max-w-md mx-auto lg:max-w-none aspect-[4/5] object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────── */}
      <section id="services" aria-labelledby="ch-services" className="scroll-mt-24 bg-stone-50 border-y border-stone-200 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <h2 id="ch-services" className="ch-serif text-4xl md:text-5xl text-stone-900 leading-tight mb-5">
              {c.services.heading}
            </h2>
            <p className="text-lg text-stone-500 leading-relaxed">{c.services.intro}</p>
          </div>
          <ul className={`grid gap-6 md:grid-cols-2 ${c.services.items.length === 4 ? "xl:grid-cols-4" : ""}`}>
            {c.services.items.map((s, i) => {
              const link = PAGE_LINKS[s.path];
              return (
                <li key={s.path}>
                  <Link
                    to={s.path}
                    className="group flex h-full flex-col bg-white border border-stone-200 rounded-xl p-8 hover:border-emerald-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(28,25,23,0.3)] transition-all duration-300"
                  >
                    <span className="ch-serif text-4xl text-emerald-600/70 mb-6">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-xl font-semibold text-stone-900 leading-snug mb-3 group-hover:text-emerald-700 transition-colors">
                      {link.name}
                    </h3>
                    <p className="text-stone-600 leading-relaxed mb-6">{link.desc}</p>
                    <ul className="space-y-3 mb-8">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-3 text-sm text-stone-600 leading-relaxed">
                          <span aria-hidden className="mt-2 w-1.5 h-1.5 rotate-45 bg-emerald-500 shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 inline-flex items-center gap-2">
                      Learn more <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── APPROACH + AUDIENCES ─────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-20 md:py-28">
        <div aria-hidden className="ch-grid absolute inset-0 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="ch-serif text-4xl md:text-5xl leading-tight mb-6">{c.approach.heading}</h2>
            <p className="text-slate-400 leading-relaxed mb-6">Built for:</p>
            <ul className="space-y-3">
              {c.audiences.map((a) => (
                <li key={a} className="flex gap-3 text-slate-300 leading-relaxed">
                  <span aria-hidden className="mt-2.5 w-1.5 h-1.5 rotate-45 bg-emerald-400 shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <ol className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10 self-start">
            {c.approach.steps.map((step, i) => (
              <li key={step.title} className="bg-slate-950 p-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">Step {i + 1}</span>
                <h3 className="text-lg font-semibold mt-3 mb-3">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section aria-labelledby="ch-faq" className="max-w-4xl mx-auto px-6 py-20 md:py-28">
        <h2 id="ch-faq" className="ch-serif text-4xl md:text-5xl text-stone-900 leading-tight mb-10">
          Frequently asked questions
        </h2>
        <div>
          {c.faq.map((q, i) => (
            <QuestionItem key={q.question} question={q.question} answer={q.answer} index={i} />
          ))}
        </div>
      </section>

      {/* ── OTHER CATEGORIES ─────────────────────────────── */}
      <section aria-labelledby="ch-more" className="bg-stone-50 border-t border-stone-200 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 id="ch-more" className="ch-serif text-3xl md:text-4xl text-stone-900 leading-tight mb-10">
            More from LushWare
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.path}>
                <Link to={o.path} className="group flex h-full flex-col overflow-hidden bg-white border border-stone-200 rounded-xl hover:border-emerald-500 transition-colors">
                  <img src={o.image} alt="" loading="lazy" width={1000} height={1250} className="w-full aspect-[4/3] object-cover object-top" />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-semibold text-stone-900 mb-2 group-hover:text-emerald-700 transition-colors">{o.name}</h3>
                    <p className="text-sm text-stone-500 leading-relaxed">{o.desc}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <p className="ch-serif text-3xl md:text-4xl text-stone-900 leading-tight max-w-2xl">
          Tell us what you want to build. <span className="text-emerald-600">We will suggest where to start.</span>
        </p>
        <Link
          to="/contact"
          className="shrink-0 px-8 py-4 bg-stone-900 hover:bg-emerald-600 text-xs font-bold uppercase tracking-[0.18em] transition-colors"
        >
          <span className="text-white">{c.cta}</span>
        </Link>
      </section>
    </div>
  );
}
