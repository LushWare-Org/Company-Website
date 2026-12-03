import { HOME_CATEGORIES } from "./homeData";

const ITEMS = HOME_CATEGORIES.flatMap((c) => c.services.map((s) => ({ code: c.code, name: s.name })));

/** Thin moving band of every service under the hero. Decorative: the same links are in the capability map. */
export default function SignalMarquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((item, i) => (
        <li key={`${item.name}-${i}`} className="flex items-center gap-3 px-6 whitespace-nowrap">
          <span className="lw-mono text-[10px] text-emerald-400/80 border border-emerald-400/30 px-1.5 py-0.5">{item.code}</span>
          <span className="text-sm text-slate-300">{item.name}</span>
          <span aria-hidden className="ml-6 w-1 h-1 rotate-45 bg-emerald-500/60" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="lw-marquee relative overflow-hidden bg-slate-950 border-y border-white/10 py-4" aria-label="Services">
      <div className="lw-marquee-track">
        {row(false)}
        {row(true)}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-950 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-950 to-transparent" />
    </div>
  );
}
