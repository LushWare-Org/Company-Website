import { Link } from "react-router-dom";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail } from "lucide-react";
import { PAGE_LINKS, type PagePath } from "@/data/links";
import { DEEP_TECH_PATH, DEEP_TECH_SERVICES } from "@/data/deepTech";
import { RD_SERVICES } from "@/data/rdServices";
import { getCategory } from "@/data/categories";
import { openCookieSettings } from "@/lib/consent";

type FooterGroup = { title: string; to?: string; links: { name: string; to: string }[] };

const pages = (paths: PagePath[]) => paths.map((p) => ({ name: PAGE_LINKS[p].name, to: p }));
const categoryGroup = (slug: Parameters<typeof getCategory>[0]): FooterGroup => {
  const c = getCategory(slug);
  return { title: c.name, to: c.path, links: pages(c.services.items.map((i) => i.path)) };
};

/** Link columns; a column with several groups stacks them. Group titles link to the category hub. */
const COLUMNS: FooterGroup[][] = [
  [{ title: "Deep Tech", to: DEEP_TECH_PATH, links: DEEP_TECH_SERVICES.map((s) => ({ name: s.name, to: s.path })) }],
  [{ title: "Research & Development", to: "/research-development", links: RD_SERVICES.map((s) => ({ name: s.name, to: s.path })) }],
  [categoryGroup("ai-intelligence")],
  [categoryGroup("hardware-iot"), categoryGroup("software-digital")],
  [
    {
      title: "Industries",
      links: pages([
        "/industries/manufacturing",
        "/industries/logistics-supply-chain",
        "/industries/tourism-hospitality",
        "/industries/field-service",
        "/industries/commercial-hvac-mep",
        "/industries/industrial-hvac-mep",
        "/industries/construction",
        "/industries/growing-businesses",
      ]),
    },
    {
      title: "Company",
      links: [
        { name: "Projects", to: "/work" },
        { name: "Blog", to: "/blog" },
        { name: "Product Builder Programme", to: "/project-base" },
        { name: "Contact", to: "/contact" },
      ],
    },
  ],
];

const SOCIALS = [
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/lushware" },
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/lush_ware_org/" },
  { name: "Facebook", icon: Facebook, href: "https://web.facebook.com/lushware/" },
];

// Note: a global `a { color: inherit }` rule overrides colour utilities on links,
// so link text colours are set on inner spans.
function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="group inline-flex items-start gap-1.5">
      <span className="text-[13.5px] leading-snug text-stone-500 group-hover:text-emerald-700 transition-colors">{children}</span>
      <ArrowUpRight size={12} className="mt-0.5 shrink-0 text-emerald-600 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
    </Link>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Brand + contact */}
        <div className="grid lg:grid-cols-12 gap-10 py-14 md:py-16 border-b border-stone-200">
          <div className="lg:col-span-6">
            <Link to="/" className="inline-block" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <img src="/logo2.jpg" alt="LushWare" width={132} height={64} className="h-12 w-auto mix-blend-multiply" />
            </Link>
            <p className="mt-6 max-w-md text-stone-600 leading-relaxed">
              Deep tech engineering, research &amp; development, AI, hardware and complex software, from the first research question to a system running in production.
            </p>
          </div>
          <div className="lg:col-span-6 flex flex-col sm:flex-row lg:justify-end items-start sm:items-center gap-6">
            <a href="mailto:info@lushware.net" className="group inline-flex items-center gap-3">
              <span className="w-11 h-11 rounded-full border border-stone-300 flex items-center justify-center text-emerald-700 group-hover:border-emerald-600 transition-colors">
                <Mail size={18} strokeWidth={1.6} />
              </span>
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">Email us</span>
                <span className="block text-lg font-medium text-stone-900 group-hover:text-emerald-700 transition-colors">info@lushware.net</span>
              </span>
            </a>
            <Link to="/contact" className="group inline-flex items-center gap-3 px-7 py-3.5 bg-stone-900 hover:bg-emerald-700 transition-colors">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-white">Start a project</span>
              <ArrowUpRight size={16} className="text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Links */}
        <nav aria-label="Footer" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-12 py-14">
          {COLUMNS.map((column, i) => (
            <div key={i} className="space-y-10">
              {column.map((group) => (
                <div key={group.title}>
                  <h2 className="mb-5 text-[11px] font-bold uppercase tracking-[0.18em]">
                    {group.to ? (
                      <Link to={group.to} className="group inline-flex items-center gap-1.5">
                        <span className="text-stone-900 group-hover:text-emerald-700 transition-colors">{group.title}</span>
                        <span aria-hidden className="text-emerald-600 transition-transform group-hover:translate-x-0.5">→</span>
                      </Link>
                    ) : (
                      <span className="text-stone-900">{group.title}</span>
                    )}
                  </h2>
                  <ul className="space-y-3">
                    {group.links.map((l) => (
                      <li key={l.to}>
                        <FooterLink to={l.to}>{l.name}</FooterLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </nav>

        {/* Bottom bar */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-5 py-6 border-t border-stone-200">
          <p className="text-xs text-stone-500 text-center md:text-left">
            © {year} LushWare. All rights reserved.
            <span aria-hidden className="mx-2 text-stone-300">·</span>
            <button type="button" onClick={openCookieSettings} className="text-stone-500 hover:text-emerald-700 underline underline-offset-2 cursor-pointer">
              Cookie settings
            </button>
          </p>
          <ul className="flex items-center gap-2">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LushWare on ${s.name}`}
                  className="group w-9 h-9 rounded-full border border-stone-300 hover:border-emerald-600 hover:bg-emerald-600 flex items-center justify-center transition-colors"
                >
                  <s.icon size={15} strokeWidth={1.6} className="text-stone-600 group-hover:text-white transition-colors" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
