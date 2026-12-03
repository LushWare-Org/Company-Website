// Single source of truth for per-route SEO metadata.
// Used at runtime by <Seo /> (client-side navigation) and at build time by
// scripts/prerender.mjs (static HTML, sitemap.xml, robots.txt).

import { faqPageJsonLd, getRouteFaq } from '../data/faq'
import { MARKETS, type MarketId } from '../data/markets'
import { getBlogState } from '../data/blogStore'
import { DEEP_TECH_HUB, DEEP_TECH_PATH, DEEP_TECH_SERVICES } from '../data/deepTech'
import { RD_SERVICES } from '../data/rdServices'
import { CATEGORIES, getCategory } from '../data/categories'
import type { BlogPost } from '../types/blog'

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://lushware.net').replace(/\/$/, '')
export const SITE_NAME = 'LushWare'
export const DEFAULT_OG_IMAGE = '/og-image.jpg'
/** Search Console / Bing Webmaster ownership tags on the homepage (only needed if the site is not verified by DNS). */
const SITE_VERIFICATION: [name: string, content: string | undefined][] = [
  ['google-site-verification', import.meta.env.VITE_GOOGLE_SITE_VERIFICATION],
  ['msvalidate.01', import.meta.env.VITE_BING_SITE_VERIFICATION],
]
/** Paths blocked in robots.txt. */
export const ROBOTS_DISALLOW = ['/admin']
/** Moved pages: prerendered as instant redirects (also add a 301 in nginx). */
export const REDIRECTS = [
  { from: '/solutions', to: '/industries/tourism-hospitality' },
  { from: '/industries/hvac', to: '/solutions/hvac-mep-service-software' },
  { from: '/industries/commercial-mep', to: '/industries/commercial-hvac-mep' },
  { from: '/industries/plumbing', to: '/industries/field-service' },
  { from: '/industries/electrical', to: '/industries/field-service' },
  { from: '/solutions/crm', to: '/solutions/ai-crm-optimization' },
  // Removed Software & Digital services (BPM, corporate websites) → Complex Software Systems Development.
  { from: '/solutions/bpm', to: '/custom-software-development' },
  { from: '/solutions/websites', to: '/custom-software-development' },
  // OEE monitoring is now a module of manufacturing operations management.
  { from: '/solutions/oee-monitoring', to: '/solutions/manufacturing-operations-management' },
]

export const ORGANIZATION = {
  name: 'LushWare',
  email: 'info@lushware.net',
  telephone: '+94716430053',
  logo: '/logo.jpeg',
  description:
    'Software and deep tech engineering company based in Sri Lanka: complex software systems, iOS and Android apps, AI, computer vision, digital twins, scientific computing, edge AI and robotics software for businesses and research organisations worldwide.',
  /** ISO 3166-1 alpha-2 country of the head office. */
  country: 'LK',
  /** Main services, most important first (schema.org knowsAbout). */
  knowsAbout: [
    'Custom Software Development',
    'Computer Vision',
    'Digital Twins',
    'Simulation Engineering',
    'Natural Language Processing',
    'Multimodal AI',
    'Scientific Machine Learning',
    'Edge AI',
    'Industrial IoT',
    'Robotics Software',
    'Research and Development',
    'Technical Feasibility Studies',
    'Mobile App Development',
    'iOS App Development',
    'Android App Development',
    'Flutter',
    'React Native',
    'AI-Powered CRM Optimization',
    'Custom CRM Development',
    'Web Application Development',
    'AI Agents',
    'Field Service Management Software',
  ],
  sameAs: [
    'https://www.linkedin.com/company/lushware',
    'https://www.instagram.com/lush_ware_org/',
  ],
}

export type RouteSeo = {
  path: string
  title: string
  description: string
  /** Keep out of search results (still crawlable so the noindex is seen). */
  noindex?: boolean
  /** Exclude from the sitemap (implied by noindex). */
  sitemap?: boolean
  /** Prerender the page body; false = head-only shell rendered client-side. */
  prerenderBody?: boolean
  /** schema.org Service type for solution/industry pages. */
  service?: string
  /** Target market (src/data/markets.ts); drives schema.org areaServed (ISO country codes). Default: Worldwide. */
  market?: MarketId
  priority?: number
  changefreq?: 'weekly' | 'monthly' | 'yearly'
  breadcrumb?: { name: string; path: string }[]
  /** Social share image (absolute or site path). Default: DEFAULT_OG_IMAGE. */
  image?: string
  /** Blog posts: og:type article + BlogPosting JSON-LD. */
  article?: {
    publishedAt: string | null
    updatedAt: string
    author: string
    section?: string
    tags: string[]
    wordCount?: number
  }
  /** Sitemap <lastmod> (YYYY-MM-DD); default: build date. */
  lastmod?: string
  /** Blog post still loading on the client: head tags are provisional (not tracked as a page view yet). */
  pending?: boolean
}

const fieldService = { name: 'Field Service Software', path: '/industries/field-service' }
const manufacturing = { name: 'Manufacturing', path: '/industries/manufacturing' }
const logistics = { name: 'Logistics & Supply Chain', path: '/industries/logistics-supply-chain' }
const tourism = { name: 'Tourism & Hospitality', path: '/industries/tourism-hospitality' }
const deepTech = { name: 'Deep Tech', path: DEEP_TECH_PATH }
const work = { name: 'Our Work', path: '/work' }
const hub = (slug: Parameters<typeof getCategory>[0]) => ({ name: getCategory(slug).name, path: getCategory(slug).path })
const rd = hub('research-development')
const ai = hub('ai-intelligence')
const hardware = hub('hardware-iot')
const software = hub('software-digital')

export const ROUTES: RouteSeo[] = [
  {
    path: '/',
    title: 'LushWare — Deep Tech, AI & Complex Software Engineering',
    description:
      'Computer vision, digital twins, multimodal AI, scientific computing, edge AI and robotics software, plus complex software systems and iOS/Android apps for businesses worldwide.',
    priority: 1.0,
    changefreq: 'weekly',
  },

  // ── Trades: US / Canada / Australia / New Zealand ─────────────────────
  {
    path: '/industries/field-service',
    title: 'Field Service Software for HVAC, Plumbing & Electrical Contractors | LushWare',
    description:
      'Scheduling, dispatch, quoting, invoicing and service agreements for trade contractors in the US, Canada, Australia and New Zealand. Syncs with QuickBooks, Xero and MYOB.',
    service: 'Field Service Management Software',
    market: 'trades',
    priority: 0.9,
  },
  {
    path: '/solutions/hvac-mep-service-software',
    title: 'HVAC / MEP Field Service Management Software — Dispatch & Invoicing | LushWare',
    description:
      'HVAC and MEP service software for heating, cooling and building services contractors in the US, Canada, Australia and NZ: scheduling, dispatch, maintenance agreements, refrigerant records, quotes and invoices.',
    service: 'HVAC and MEP Field Service Management Software',
    market: 'trades',
    breadcrumb: [fieldService],
    priority: 0.8,
  },
  {
    path: '/solutions/hvac-mep-maintenance-management',
    title: 'HVAC / MEP Maintenance Management Software — Assets, PPM & SLAs | LushWare',
    description:
      'HVAC and MEP maintenance management software for contractors, FM providers and in-house teams: asset registers, PPM scheduling, SLA tickets, mobile job cards, condition-based maintenance and client reports.',
    service: 'HVAC and MEP Maintenance Management Software',
    market: 'commercialMep',
    breadcrumb: [{ name: 'Commercial HVAC & MEP', path: '/industries/commercial-hvac-mep' }],
    priority: 0.8,
  },

  // ── Commercial HVAC / MEP: Europe, Middle East, East & South Asia ─────
  {
    path: '/industries/commercial-hvac-mep',
    title: 'Commercial HVAC & MEP Software — Projects, AMC & PPM | LushWare',
    description:
      'Commercial HVAC & MEP software for contractors and FM providers in Europe, the Middle East, East Asia and South Asia: project control, AMC management, PPM scheduling and BIM/BMS integration.',
    service: 'Commercial HVAC and MEP Project and Maintenance Software',
    market: 'commercialMep',
    priority: 0.9,
  },
  {
    path: '/industries/industrial-hvac-mep',
    title: 'Industrial HVAC & MEP Software — Critical Plant & Utilities | LushWare',
    description:
      'Industrial HVAC & MEP software for factories, data centres, pharma and process plants: critical utility monitoring, condition-based maintenance, energy analytics, environmental records and shutdown planning.',
    service: 'Industrial HVAC and MEP Monitoring and Maintenance Software',
    market: 'industrial',
    image: '/og/industry-industrial-hvac-mep.jpg',
    priority: 0.9,
  },
  {
    path: '/industries/construction',
    title: 'Construction Management Software — Budget to Handover | LushWare',
    description:
      'Construction management software for contractors and developers: job costing, variations, daily site diaries, drawings and RFIs, subcontractors, payment claims, snags and handover.',
    service: 'Construction Management Software',
    market: 'smb',
    image: '/og/industry-construction.jpg',
    priority: 0.9,
  },
  {
    path: '/industries/growing-businesses',
    title: 'Business Software for Small & Mid-Sized Businesses | LushWare',
    description:
      'Business software for growing small and mid-sized businesses: one system for customers, orders, stock and jobs, CRM and follow-ups, workflow automation, AI agents and customer and staff apps.',
    service: 'Business Software for Small and Mid-Sized Businesses',
    market: 'smb',
    image: '/og/industry-growing-businesses.jpg',
    priority: 0.9,
  },

  // ── Manufacturing & supply chain: global ──────────────────────────────
  {
    path: '/industries/manufacturing',
    title: 'Manufacturing Software — AI, IoT & Smart Factory Solutions | LushWare',
    description:
      'AI-powered manufacturing software for global plants: real-time production monitoring, predictive maintenance, quality intelligence and digital twins integrated with your ERP.',
    service: 'Manufacturing Operations Software',
    market: 'industrial',
    priority: 0.8,
  },
  {
    path: '/solutions/predictive-maintenance',
    title: 'Predictive Maintenance Application — Condition Monitoring & AI | LushWare',
    description:
      'Predict equipment failures before they stop production. Condition monitoring, remaining useful life estimates and automatic work orders in SAP PM, Maximo or your CMMS.',
    service: 'Predictive Maintenance Application',
    market: 'industrial',
    breadcrumb: [manufacturing],
    priority: 0.8,
  },
  {
    path: '/solutions/manufacturing-operations-management',
    title: 'Manufacturing Operations Management (MOM) Software | LushWare',
    description:
      'Manufacturing operations management software between your ERP and the shop floor: production scheduling, work orders, live OEE and downtime, quality, SPC and batch traceability.',
    service: 'Manufacturing Operations Management Software',
    market: 'industrial',
    breadcrumb: [manufacturing],
    priority: 0.8,
  },
  {
    path: '/industries/logistics-supply-chain',
    title: 'Logistics & Supply Chain Software — Visibility & Optimization | LushWare',
    description:
      'Supply chain software for global operators: real-time visibility, fleet and route optimization, warehouse intelligence, demand forecasting and supply chain digital twins.',
    service: 'Logistics and Supply Chain Software',
    market: 'industrial',
    priority: 0.8,
  },
  {
    path: '/solutions/warehouse-management',
    title: 'Warehouse Management Software (WMS), Built Around Your Flow | LushWare',
    description:
      'A WMS built around your warehouse: barcode and RFID receiving, real-time inventory, pick and pack, carrier labels and integration with SAP, Dynamics, NetSuite or Odoo.',
    service: 'Warehouse Management Software',
    market: 'industrial',
    breadcrumb: [logistics],
    priority: 0.8,
  },

  // ── Tourism: Europe, Asia Pacific, GCC, South Asia ────────────────────
  {
    path: '/industries/tourism-hospitality',
    title: 'Tourism & Hospitality Software for Tour Operators, DMCs & Hotels | LushWare',
    description:
      'Booking, travel CRM, hotel and property management with AI demand forecasting for tour operators, DMCs and hotels in Europe, Asia Pacific, the Middle East and South Asia (GCC, Sri Lanka, India).',
    service: 'Tourism and Hospitality Software',
    market: 'tourism',
    priority: 0.8,
  },
  {
    path: '/solutions/travel-agency-software',
    title: 'Travel Agency Operations Management Software — Quotes & Bookings | LushWare',
    description:
      'Travel agency software for agencies and tour operators in Europe, Asia Pacific, the Middle East and South Asia: itinerary quotes, bookings, supplier contracts, payments, B2B agent portals and travel CRM.',
    service: 'Travel Agency Operations Management Software',
    market: 'tourism',
    breadcrumb: [tourism],
    priority: 0.8,
  },

  // ── Global SMBs: custom projects ──────────────────────────────────────
  {
    path: '/custom-software-development',
    title: 'Custom Software Development — Complex Software Systems | LushWare',
    description:
      'Complex software systems development: enterprise and custom business software, SaaS platforms, APIs, real-time and cloud-native systems. No upfront payment — we build first.',
    service: 'Custom Software Development',
    market: 'smb',
    image: '/og/custom-software-development.jpg',
    breadcrumb: [software],
    priority: 0.9,
  },
  {
    path: '/solutions/ai-crm-optimization',
    title: 'AI-Powered CRM Optimization for Salesforce, HubSpot, Zoho & Pipedrive | LushWare',
    description:
      'AI-powered CRM optimization: we connect Salesforce, HubSpot, Zoho CRM or Pipedrive to WhatsApp, email and payments and add AI agents for lead scoring, follow-ups, churn prediction and forecasting.',
    service: 'AI-Powered CRM Optimization',
    market: 'smb',
    breadcrumb: [ai],
    priority: 0.8,
  },
  {
    path: '/solutions/ai-agents',
    title: 'AI Agents & AI Chatbots for Business | LushWare',
    description:
      'Automate, engage and optimize with AI. LushWare designs AI agents and AI chatbots that handle customer conversations, qualify leads and automate repetitive work.',
    service: 'AI Agent Development',
    market: 'smb',
    breadcrumb: [ai],
    priority: 0.8,
  },
  {
    path: '/solutions/mobile-apps',
    title: 'Mobile App Development Company — iOS & Android | LushWare',
    description:
      'iOS and Android app development for businesses worldwide: customer apps and offline field apps connected to your systems. No upfront payment — we build first.',
    service: 'Mobile Application Development',
    market: 'smb',
    image: '/og/mobile-apps.jpg',
    breadcrumb: [software],
    priority: 0.8,
  },

  // ── Deep Tech: worldwide ──────────────────────────────────────────────
  {
    path: DEEP_TECH_PATH,
    title: DEEP_TECH_HUB.seo.title,
    description: DEEP_TECH_HUB.seo.description,
    image: DEEP_TECH_HUB.image.og,
    priority: 0.9,
  },

  // ── Service category hubs ─────────────────────────────────────────────
  ...CATEGORIES.map(
    (c): RouteSeo => ({
      path: c.path,
      title: c.seo.title,
      description: c.seo.description,
      service: c.seo.service,
      image: c.image.og,
      priority: 0.9,
    }),
  ),
  ...DEEP_TECH_SERVICES.map(
    (s): RouteSeo => ({
      path: s.path,
      title: s.seo.title,
      description: s.seo.description,
      service: s.seo.service,
      breadcrumb: [deepTech],
      image: s.image.og,
      priority: 0.9,
    }),
  ),

  // ── Research & Development: deep tech R&D services, worldwide ─────────
  ...RD_SERVICES.map(
    (s): RouteSeo => ({
      path: s.path,
      title: s.seo.title,
      description: s.seo.description,
      service: s.seo.service,
      breadcrumb: [rd],
      image: s.image.og,
      priority: 0.9,
    }),
  ),

  // ── AI & Intelligence, Hardware & IoT ─────────────────────────────────
  {
    path: '/solutions/iot-product-development',
    title: 'IoT Product Development Services | LushWare',
    description:
      'Connect devices and achieve operational excellence with end-to-end IoT product development — sensors, connectivity, cloud platforms and dashboards.',
    service: 'IoT Product Development',
    breadcrumb: [hardware],
    priority: 0.8,
  },
  {
    path: '/solutions/product-engineering',
    title: 'Product Engineering & Embedded Systems | LushWare',
    description:
      'From concept to market-ready hardware: product engineering, embedded systems, PCB design and firmware development, done properly.',
    service: 'Product Engineering',
    breadcrumb: [hardware],
    priority: 0.8,
  },
  {
    path: '/solutions/ai-process-optimization',
    title: 'AI Process Optimization & Operational Intelligence | LushWare',
    description:
      'See what is happening and know what to do next. AI process optimization that adds five layers of operational intelligence to your existing operations.',
    service: 'AI Process Optimization',
    breadcrumb: [ai],
    priority: 0.8,
  },
  {
    path: '/solutions/autonomous-decision-intelligence',
    title: 'Autonomous Decision Intelligence | LushWare',
    description:
      'Operations that decide, act and keep improving. Autonomous decision intelligence that moves your business step by step towards self-running operations.',
    service: 'Decision Intelligence',
    breadcrumb: [ai],
    priority: 0.8,
  },

  {
    path: '/work',
    title: 'Our Work — Projects & Case Studies | LushWare',
    description:
      'Explore LushWare projects showcasing innovation across travel, hospitality, real estate, CRM, automation and digital products.',
    priority: 0.7,
    changefreq: 'monthly',
  },
  {
    path: '/case-studies/meet-me-maldives',
    title: 'Meet Me Maldives Case Study: AI Travel Recommendations | LushWare',
    description:
      'How LushWare built Meet Me Maldives, a travel deals platform with AI-powered recommendations that personalize offers to each traveller\'s profile and behaviour.',
    breadcrumb: [work],
    image: '/og/case-study-meet-me-maldives.jpg',
    priority: 0.7,
    changefreq: 'yearly',
  },
  {
    path: '/case-studies/yo-maldives',
    title: 'Yo Maldives Case Study: B2B Travel Platform Development | LushWare',
    description:
      'How LushWare built Yo Maldives, a B2B travel platform where agencies register, search trade hotel rates, request bookings and generate client quotes.',
    breadcrumb: [work],
    image: '/og/case-study-yo-maldives.jpg',
    priority: 0.7,
    changefreq: 'yearly',
  },
  {
    path: '/blog',
    title: 'Blog — Software, AI & Operations Insights | LushWare',
    description:
      'Practical articles from LushWare on field service software, manufacturing and supply chain AI, tourism systems, custom software and business automation.',
    priority: 0.7,
    changefreq: 'weekly',
  },
  {
    path: '/project-base',
    title: 'Become a Product Builder | LushWare',
    description:
      'Join LushWare programs and become a product builder — collaborate on real products and grow your skills with our team.',
    priority: 0.5,
  },
  {
    path: '/contact',
    title: 'Book a Free Consultation | LushWare',
    description:
      'Book a free consultation with LushWare. Tell us about your business and we will show you how to automate operations with CRM, AI and custom software.',
    priority: 0.7,
  },
  // Demo templates: reachable but kept out of search results.
  {
    path: '/templates/consultancy',
    title: 'Consultancy Website Template | LushWare',
    description: 'Consultancy website template demo by LushWare.',
    noindex: true,
  },
  {
    path: '/templates/healthcare',
    title: 'Healthcare Website Template | LushWare',
    description: 'Healthcare website template demo by LushWare.',
    noindex: true,
  },
  {
    path: '/templates/real-estate',
    title: 'Real Estate Website Template | LushWare',
    description: 'Real estate website template demo by LushWare.',
    noindex: true,
  },
  // Admin: client-rendered only, never indexed.
  {
    path: '/admin',
    title: 'Admin | LushWare',
    description: 'LushWare admin.',
    noindex: true,
    prerenderBody: false,
  },
  {
    path: '/admin/dashboard',
    title: 'Admin Dashboard | LushWare',
    description: 'LushWare admin dashboard.',
    noindex: true,
    prerenderBody: false,
  },
  {
    path: '/admin/blog',
    title: 'Blog Posts | LushWare Admin',
    description: 'Manage LushWare blog posts.',
    noindex: true,
    prerenderBody: false,
  },
  {
    path: '/admin/blog/edit',
    title: 'Edit Blog Post | LushWare Admin',
    description: 'Write a LushWare blog post.',
    noindex: true,
    prerenderBody: false,
  },
]

const blog = { name: 'Blog', path: '/blog' }

/** SEO for one blog post (built from API data, not listed in ROUTES). */
export function blogPostSeo(post: BlogPost): RouteSeo {
  return {
    path: `/blog/${post.slug}`,
    title: post.seo.metaTitle || `${post.title} | LushWare Blog`,
    description: post.seo.metaDescription || post.excerpt,
    noindex: post.seo.noindex,
    image: post.coverImage.url || undefined,
    breadcrumb: [blog],
    priority: 0.6,
    changefreq: 'monthly',
    lastmod: post.updatedAt.slice(0, 10),
    article: {
      publishedAt: post.publishedAt,
      updatedAt: post.updatedAt,
      author: post.author.name,
      section: post.category || undefined,
      tags: post.tags,
      wordCount: post.wordCount,
    },
  }
}

export const NOT_FOUND_SEO: RouteSeo = {
  path: '/404',
  title: 'Page Not Found | LushWare',
  description: 'The page you are looking for does not exist.',
  noindex: true,
}

export function getRouteSeo(pathname: string): RouteSeo {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : pathname
  const route = ROUTES.find((r) => r.path === normalized)
  if (route) return route
  const slug = normalized.match(/^\/blog\/([^/]+)$/)?.[1]
  if (slug) {
    const entry = getBlogState().posts[decodeURIComponent(slug)]
    if (entry) return blogPostSeo(entry.post)
    if (entry === undefined) return { ...ROUTES.find((r) => r.path === '/blog')!, path: normalized, breadcrumb: [blog], pending: true }
  }
  return NOT_FOUND_SEO
}

export const absoluteUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path === '/' ? '/' : path}`)

/** schema.org areaServed: ISO 3166-1 alpha-2 codes for a target market, or "Worldwide". */
function areaServed(route: RouteSeo): string | string[] {
  const codes = route.market ? MARKETS[route.market].areaServed : ['Worldwide']
  return codes.length === 1 ? codes[0] : codes
}

/** JSON-LD graph for a route. */
export function getStructuredData(route: RouteSeo): object[] {
  const org = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: ORGANIZATION.name,
    url: `${SITE_URL}/`,
    logo: absoluteUrl(ORGANIZATION.logo),
    description: ORGANIZATION.description,
    address: { '@type': 'PostalAddress', addressCountry: ORGANIZATION.country },
    knowsAbout: ORGANIZATION.knowsAbout,
    email: ORGANIZATION.email,
    telephone: ORGANIZATION.telephone,
    sameAs: ORGANIZATION.sameAs,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: ORGANIZATION.email,
      telephone: ORGANIZATION.telephone,
    },
  }
  const data: object[] = []
  if (route.path === '/') {
    data.push(org, {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#organization` },
    })
  }
  if (route.path === '/blog') {
    data.push({
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      name: 'LushWare Blog',
      description: route.description,
      url: absoluteUrl(route.path),
      publisher: org,
    })
  }
  if (route.article && !route.pending) {
    const a = route.article
    data.push({
      '@type': 'BlogPosting',
      headline: route.title.split(/ [|—] /)[0].slice(0, 110),
      description: route.description,
      image: absoluteUrl(route.image ?? DEFAULT_OG_IMAGE),
      url: absoluteUrl(route.path),
      mainEntityOfPage: absoluteUrl(route.path),
      datePublished: a.publishedAt ?? a.updatedAt,
      dateModified: a.updatedAt,
      author: a.author === ORGANIZATION.name || /team$/i.test(a.author) ? org : { '@type': 'Person', name: a.author },
      publisher: org,
      ...(a.section ? { articleSection: a.section } : {}),
      ...(a.tags.length ? { keywords: a.tags.join(', ') } : {}),
      ...(a.wordCount ? { wordCount: a.wordCount } : {}),
      isPartOf: { '@id': `${SITE_URL}/blog#blog` },
    })
  }
  if (route.service) {
    data.push({
      '@type': 'Service',
      name: route.service,
      serviceType: route.service,
      description: route.description,
      url: absoluteUrl(route.path),
      provider: org,
      areaServed: areaServed(route),
    })
  }
  const faq = route.noindex ? [] : getRouteFaq(route.path)
  if (faq.length) data.push(faqPageJsonLd(faq))
  if (route.path !== '/' && !route.noindex) {
    const trail = [{ name: 'Home', path: '/' }, ...(route.breadcrumb ?? []), { name: route.title.split(/ [|—] /)[0], path: route.path }]
    data.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: t.name,
        item: absoluteUrl(t.path),
      })),
    })
  }
  return data.length ? [{ '@context': 'https://schema.org', '@graph': data }] : []
}

/** Head tags as an HTML string — used by the prerender script. */
export function renderHeadTags(route: RouteSeo): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const url = absoluteUrl(route.path)
  const image = absoluteUrl(route.image ?? DEFAULT_OG_IMAGE)
  const a = route.article
  const tags = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    route.noindex ? `<meta name="robots" content="noindex, follow" />` : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    route.path !== NOT_FOUND_SEO.path ? `<link rel="canonical" href="${url}" />` : '',
    ...(route.path === '/' ? SITE_VERIFICATION.filter(([, content]) => content).map(([name, content]) => `<meta name="${name}" content="${esc(content!)}" />`) : []),
    `<meta property="og:type" content="${a ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    ...(route.image ? [] : [`<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`]),
    ...(a && !route.pending
      ? [
          a.publishedAt ? `<meta property="article:published_time" content="${a.publishedAt}" />` : '',
          `<meta property="article:modified_time" content="${a.updatedAt}" />`,
          a.section ? `<meta property="article:section" content="${esc(a.section)}" />` : '',
          ...a.tags.map((t) => `<meta property="article:tag" content="${esc(t)}" />`),
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    ...getStructuredData(route).map(
      (d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`,
    ),
  ]
  // data-seo marks tags that <Seo /> replaces on client-side navigation.
  return tags
    .filter(Boolean)
    .map((t) => t.replace(/^<(\w+)/, '<$1 data-seo'))
    .join('\n    ')
}
