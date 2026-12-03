// Data for the homepage sections, derived from the site's single sources
// (deepTech.ts, categories.ts, links.ts), so the homepage never drifts from the service pages.

import { CATEGORIES } from "@/data/categories";
import { DEEP_TECH_PATH, DEEP_TECH_SERVICES } from "@/data/deepTech";
import { PAGE_LINKS } from "@/data/links";

export type HomeCategory = {
  code: string;
  name: string;
  short: string;
  path: string;
  services: { name: string; desc: string; path: string }[];
};

const CODES: Record<string, string> = {
  "research-development": "RD",
  "ai-intelligence": "AI",
  "hardware-iot": "HW",
  "software-digital": "SW",
};

export const HOME_CATEGORIES: HomeCategory[] = [
  {
    code: "DT",
    name: "Deep Tech Engineering",
    short: "Software that sees, simulates, understands and acts: six disciplines built on research-grade methods.",
    path: DEEP_TECH_PATH,
    services: DEEP_TECH_SERVICES.map((s) => ({ name: s.name, desc: s.short, path: s.path })),
  },
  ...CATEGORIES.map((c) => ({
    code: CODES[c.slug],
    name: c.name,
    short: c.short,
    path: c.path,
    services: c.services.items.map((i) => ({ name: PAGE_LINKS[i.path].name, desc: PAGE_LINKS[i.path].desc, path: i.path })),
  })),
];

export const SERVICE_COUNT = HOME_CATEGORIES.reduce((n, c) => n + c.services.length, 0);
