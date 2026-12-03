import { Link } from "react-router-dom";

/** Closing call to action. */
export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div aria-hidden className="lw-grid-dark absolute inset-0" />
      <div aria-hidden className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[700px] rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6 py-28 md:py-40 text-center">
        <p className="lw-label lw-mono text-emerald-400 justify-center mb-8">
          <span className="h-px w-10 bg-emerald-500" />
          <span>Start here</span>
          <span className="h-px w-10 bg-emerald-500" />
        </p>
        <h2 className="lw-serif text-5xl sm:text-6xl md:text-8xl leading-[1] tracking-tight mb-8">
          Got a hard problem?
          <br />
          <span className="text-emerald-400">Let&apos;s engineer it.</span>
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed mb-12">
          Tell us what you want to build, from a research question to a production system. We will tell you plainly what is possible and where to start.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="group inline-flex items-center gap-3 px-9 py-4 bg-emerald-500 hover:bg-white transition-colors">
            <span className="text-xs font-bold tracking-[0.18em] uppercase text-slate-950">Start your project</span>
            <span aria-hidden className="text-slate-950 transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link to="/deep-tech" className="group inline-flex items-center gap-3 px-9 py-4 border border-white/25 hover:border-white transition-colors">
            <span className="text-xs font-bold tracking-[0.18em] uppercase text-white">Explore Deep Tech</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
