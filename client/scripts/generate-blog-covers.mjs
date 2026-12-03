// Renders cover images for the blog posts in server/data/blogSeedPostsNew*.js, in the same
// dark style as the Deep Tech and industry artwork. No text is drawn.
//
//   node scripts/generate-blog-covers.mjs
//
// Output: public/blog/<slug>.webp (1600×900)

import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public')
const W = 1600
const H = 900
const G = '#34d399'
const n = (v) => Math.round(v * 10) / 10

function frame(body) {
  let grid = ''
  for (let x = 0; x <= W; x += 50) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#fff" stroke-opacity="0.035"/>`
  for (let y = 0; y <= H; y += 50) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#fff" stroke-opacity="0.035"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="bg" cx="0.5" cy="0.45" r="0.85"><stop offset="0" stop-color="#0b2a22"/><stop offset="0.6" stop-color="#05140f"/><stop offset="1" stop-color="#020806"/></radialGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${G}" stop-opacity="0.28"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>${grid}
  <ellipse cx="${W / 2}" cy="${H / 2}" rx="620" ry="360" fill="url(#glow)"/>
  ${body}</svg>`
}
const panel = (x, y, w, h, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#071712" stroke="${G}" stroke-opacity="0.55" ${extra}/>`
const bar = (x, y, w, h = 10, op = 0.8, c = G) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}" fill-opacity="${op}"/>`
const arrow = (x1, y1, x2, y2, c = G) => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const h = (d) => `${n(x2 - 16 * Math.cos(a + d))},${n(y2 - 16 * Math.sin(a + d))}`
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round"/><polygon points="${x2},${y2} ${h(0.45)} ${h(-0.45)}" fill="${c}"/>`
}

/** Nine rising TRL bars, grouped into three ranges. */
function trl() {
  let b = ''
  const x0 = 300, bw = 90, gap = 22, base = 720
  const ranges = [[0, 2, '#38bdf8'], [2, 4, G], [4, 8, '#a7f3d0']]
  for (let i = 0; i < 9; i++) {
    const h = 70 + i * 52
    const c = ranges.find(([a, z]) => i >= a && i <= z)[2]
    b += `<rect x="${x0 + i * (bw + gap)}" y="${base - h}" width="${bw}" height="${h}" rx="8" fill="${c}" fill-opacity="${0.18 + i * 0.07}" stroke="${c}" stroke-opacity="0.8"/>`
  }
  ranges.forEach(([a, z, c], k) => {
    const xa = x0 + a * (bw + gap), xz = x0 + z * (bw + gap) + bw
    b += `<line x1="${xa}" y1="${770 + k * 18}" x2="${xz}" y2="${770 + k * 18}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`
  })
  return frame(b)
}

/** Sketch → wireframe box → finished product. */
function pocMvp() {
  let b = ''
  // sketch (dashed circle with scribble)
  b += `<circle cx="380" cy="450" r="130" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 10"/>`
  b += `<path d="M310 470 q30 -60 60 0 t60 0 t40 -20" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>`
  // wireframe cube
  const cx = 800, cy = 450, s = 120
  b += `<polygon points="${cx},${cy - s} ${cx + s},${cy - s / 2} ${cx},${cy} ${cx - s},${cy - s / 2}" fill="none" stroke="${G}" stroke-width="3"/>`
  b += `<path d="M${cx - s} ${cy - s / 2} V${cy + s / 2} L${cx} ${cy + s} V${cy} M${cx + s} ${cy - s / 2} V${cy + s / 2} L${cx} ${cy + s}" fill="none" stroke="${G}" stroke-width="3"/>`
  // product (solid device)
  b += panel(1100, 310, 260, 280)
  b += bar(1135, 350, 190, 14, 0.9) + bar(1135, 382, 140, 10, 0.5) + bar(1135, 520, 120, 36, 0.85)
  b += `<rect x="1135" y="410" width="190" height="90" rx="8" fill="${G}" fill-opacity="0.12" stroke="${G}" stroke-opacity="0.5"/>`
  b += arrow(530, 450, 650, 450) + arrow(950, 450, 1080, 450)
  return frame(b)
}

/** Scattered experiment points flowing through pipeline stages into a server rack. */
function researchToProduction() {
  let b = ''
  let seed = 7
  const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
  for (let i = 0; i < 70; i++) b += `<circle cx="${n(200 + r() * 260)}" cy="${n(300 + r() * 300)}" r="${n(3 + r() * 5)}" fill="${G}" fill-opacity="${n(0.3 + r() * 0.6)}"/>`
  for (let k = 0; k < 3; k++) b += `<rect x="${560 + k * 150}" y="400" width="110" height="100" rx="12" fill="#0b2a22" stroke="${G}" stroke-opacity="0.7"/>` + bar(580 + k * 150, 440, 70, 10, 0.7)
  b += arrow(470, 450, 545, 450) + arrow(890, 450, 1030, 450)
  b += panel(1050, 260, 260, 380)
  for (let i = 0; i < 6; i++) b += `<rect x="1075" y="${285 + i * 58}" width="210" height="40" rx="6" fill="#0b2a22" stroke="${G}" stroke-opacity="0.4"/><circle cx="1255" cy="${305 + i * 58}" r="6" fill="${G}"/>` + bar(1095, 300 + i * 58, 100, 8, 0.5)
  return frame(b)
}

/** Spreadsheet grid on the left becoming a dashboard on the right. */
function spreadsheets() {
  let b = ''
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 6; c++)
      b += `<rect x="${180 + c * 78}" y="${230 + r * 50}" width="72" height="44" fill="${(r + c) % 5 === 0 ? '#f59e0b' : '#0b2a22'}" fill-opacity="${(r + c) % 5 === 0 ? 0.35 : 0.9}" stroke="#94a3b8" stroke-opacity="0.35"/>`
  b += arrow(690, 450, 830, 450)
  b += panel(860, 220, 560, 460)
  for (let i = 0; i < 6; i++) b += `<rect x="${900 + i * 52}" y="${560 - (i * 28 + 60)}" width="36" height="${i * 28 + 60}" rx="5" fill="${G}" fill-opacity="${0.45 + i * 0.08}"/>`
  b += `<polyline points="1240,560 1280,500 1320,520 1360,430 1390,450" fill="none" stroke="${G}" stroke-width="4"/>` + bar(900, 260, 220, 14, 0.9) + bar(900, 292, 140, 10, 0.5)
  b += `<circle cx="1320" cy="320" r="48" fill="none" stroke="${G}" stroke-width="14" stroke-dasharray="200 102"/>`
  return frame(b)
}

/** PPM calendar (left) vs dispatch map (right). */
function cmmsVsFsm() {
  let b = panel(170, 200, 580, 500) + panel(850, 200, 580, 500)
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 7; c++) {
      const on = (r * 7 + c) % 4 === 1
      b += `<rect x="${200 + c * 76}" y="${240 + r * 88}" width="64" height="70" rx="8" fill="${on ? G : '#0b2a22'}" fill-opacity="${on ? 0.45 : 1}" stroke="${G}" stroke-opacity="0.25"/>`
    }
  for (let x = 880; x <= 1400; x += 65) b += `<line x1="${x}" y1="230" x2="${x}" y2="670" stroke="#fff" stroke-opacity="0.06"/>`
  for (let y = 230; y <= 670; y += 55) b += `<line x1="880" y1="${y}" x2="1400" y2="${y}" stroke="#fff" stroke-opacity="0.06"/>`
  const pins = [[940, 600], [1040, 420], [1180, 520], [1290, 330], [1360, 590]]
  b += `<polyline points="${pins.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="6 10"/>`
  for (const [x, y] of pins) b += `<circle cx="${x}" cy="${y}" r="16" fill="#38bdf8" fill-opacity="0.25"/><circle cx="${x}" cy="${y}" r="8" fill="#38bdf8"/>`
  return frame(b)
}

/** Three stacked layers: ERP, MOM, machines. */
function mom() {
  let b = ''
  const layer = (y, w, c, op) => `<polygon points="${800 - w},${y} ${800},${y - w * 0.42} ${800 + w},${y} ${800},${y + w * 0.42}" fill="${c}" fill-opacity="${op}" stroke="${c}" stroke-opacity="0.85" stroke-width="2"/>`
  b += layer(640, 430, '#38bdf8', 0.12) + layer(470, 400, G, 0.28) + layer(300, 330, '#a7f3d0', 0.14)
  for (const x of [560, 700, 900, 1040]) b += `<line x1="${x}" y1="${x < 800 ? 560 : 560}" x2="${x}" y2="${x < 800 ? 470 : 470}" stroke="${G}" stroke-opacity="0.5" stroke-dasharray="3 8" stroke-width="2"/>`
  for (const [x, y] of [[640, 650], [800, 700], [960, 650]]) b += `<rect x="${x - 40}" y="${y - 40}" width="80" height="50" rx="6" fill="#0b2a22" stroke="#38bdf8" stroke-opacity="0.7"/>`
  b += bar(720, 455, 160, 12, 0.9) + bar(740, 485, 120, 8, 0.6)
  return frame(b)
}

/** Vibration signal with an anomaly → declining health curve → work order card. */
function predictive() {
  let b = ''
  const pts = []
  for (let x = 120; x <= 760; x += 6) {
    const spike = Math.max(0, 1 - Math.abs(x - 600) / 26) * 150
    pts.push(`${x},${n(450 + 30 * Math.sin(x / 14) + 14 * Math.sin(x / 5) - spike)}`)
  }
  b += `<polyline points="${pts.join(' ')}" fill="none" stroke="${G}" stroke-width="3"/>`
  b += `<circle cx="600" cy="300" r="34" fill="none" stroke="#f59e0b" stroke-width="3"/><circle cx="600" cy="300" r="58" fill="none" stroke="#f59e0b" stroke-opacity="0.35"/>`
  b += `<path d="M820 300 C 960 310, 1020 360, 1080 470 S 1140 600, 1170 640" fill="none" stroke="#f59e0b" stroke-width="4"/>`
  b += `<line x1="820" y1="660" x2="1180" y2="660" stroke="#fff" stroke-opacity="0.2"/><line x1="820" y1="280" x2="820" y2="660" stroke="#fff" stroke-opacity="0.2"/>`
  b += panel(1220, 330, 240, 260) + bar(1250, 365, 170, 14, 0.9) + bar(1250, 400, 120, 10, 0.5) + bar(1250, 430, 150, 10, 0.5)
  b += `<rect x="1250" y="500" width="110" height="50" rx="8" fill="${G}" fill-opacity="0.85"/>`
  return frame(b)
}

/** Isometric racks with fast movers near dispatch. */
function slotting() {
  const S = 44
  const P = (x, y, z = 0) => [n(760 + (x - y) * 0.866 * S), n(260 + (x + y) * 0.5 * S - z * S)]
  const poly = (a) => a.map((p) => p.join(',')).join(' ')
  let b = ''
  for (let x = 0; x <= 14; x++) b += `<line x1="${P(x, 0)[0]}" y1="${P(x, 0)[1]}" x2="${P(x, 10)[0]}" y2="${P(x, 10)[1]}" stroke="${G}" stroke-opacity="0.1"/>`
  for (let y = 0; y <= 10; y++) b += `<line x1="${P(0, y)[0]}" y1="${P(0, y)[1]}" x2="${P(14, y)[0]}" y2="${P(14, y)[1]}" stroke="${G}" stroke-opacity="0.1"/>`
  // dock strip
  b += `<polygon points="${poly([P(0, 9), P(14, 9), P(14, 10), P(0, 10)])}" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-opacity="0.6"/>`
  for (let row = 0; row < 4; row++) {
    const y = 1 + row * 2
    for (let x = 1; x < 13; x++) {
      const fast = row === 3 && x > 2 && x < 11
      for (let z = 0; z < 3; z++) {
        const c = fast && z === 0 ? G : '#1e3a34'
        const t = [P(x, y, z + 0.8), P(x + 0.9, y, z + 0.8), P(x + 0.9, y + 0.9, z + 0.8), P(x, y + 0.9, z + 0.8)]
        const l = [P(x, y + 0.9, z), P(x + 0.9, y + 0.9, z), P(x + 0.9, y + 0.9, z + 0.8), P(x, y + 0.9, z + 0.8)]
        b += `<polygon points="${poly(l)}" fill="${c}" fill-opacity="${fast && z === 0 ? 0.5 : 0.8}" stroke="${G}" stroke-opacity="0.3"/><polygon points="${poly(t)}" fill="${c}" fill-opacity="${fast && z === 0 ? 0.8 : 0.9}" stroke="${G}" stroke-opacity="0.3"/>`
      }
    }
  }
  return frame(b)
}

/** Route through trip stages with a plane path above. */
function travel() {
  let b = ''
  const stops = [[230, 600], [480, 480], [740, 560], [990, 430], [1240, 520], [1400, 380]]
  b += `<polyline points="${stops.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${G}" stroke-width="4" stroke-dasharray="8 12"/>`
  stops.forEach(([x, y], i) => {
    b += `<circle cx="${x}" cy="${y}" r="30" fill="#071712" stroke="${G}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${i === stops.length - 1 ? 14 : 9}" fill="${G}" fill-opacity="${0.5 + i * 0.1}"/>`
  })
  b += `<path d="M200 330 Q 800 120 1400 250" fill="none" stroke="#38bdf8" stroke-opacity="0.6" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/>`
  b += `<g transform="translate(1000 196) rotate(8)"><path d="M-40 0 L40 0 M-6 0 L-26 -26 M-6 0 L-26 26 M30 0 L22 -10 M30 0 L22 10" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" fill="none"/></g>`
  b += panel(260, 200, 220, 120) + bar(285, 230, 150, 12, 0.9) + bar(285, 258, 110, 9, 0.5) + bar(285, 282, 130, 9, 0.5)
  return frame(b)
}

/** Map grid with job pins and technician routes. */
function dispatch() {
  let b = ''
  for (let x = 200; x <= 1400; x += 80) b += `<line x1="${x}" y1="160" x2="${x}" y2="740" stroke="#fff" stroke-opacity="0.07"/>`
  for (let y = 160; y <= 740; y += 72) b += `<line x1="200" y1="${y}" x2="1400" y2="${y}" stroke="#fff" stroke-opacity="0.07"/>`
  const routes = [
    ['#34d399', [[300, 660], [440, 520], [600, 580], [760, 400]]],
    ['#38bdf8', [[300, 660], [520, 300], [760, 250], [980, 330]]],
    ['#fbbf24', [[300, 660], [700, 700], [1000, 600], [1260, 460]]],
  ]
  for (const [c, pts] of routes) {
    b += `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`
    for (const [x, y] of pts.slice(1)) b += `<path d="M${x} ${y} c -14 -22 -22 -34 -22 -46 a 22 22 0 1 1 44 0 c 0 12 -8 24 -22 46z" fill="${c}" fill-opacity="0.85"/>`
  }
  b += `<rect x="270" y="630" width="60" height="60" rx="10" fill="#071712" stroke="${G}" stroke-width="3"/>`
  b += `<circle cx="1260" cy="414" r="40" fill="none" stroke="#f59e0b" stroke-opacity="0.6" stroke-width="3"/>`
  return frame(b)
}

async function fromArt(src) {
  return sharp(path.join(ROOT, src)).resize(W, H, { fit: 'cover' }).toBuffer()
}

const COVERS = {
  'technology-readiness-levels-trl-explained': trl,
  'proof-of-concept-vs-prototype-vs-mvp': pocMvp,
  'research-code-to-production': researchToProduction,
  'condition-based-maintenance-industrial-hvac': () => fromArt('Industry/industrial-hvac-mep.webp'),
  'construction-job-costing-cost-at-completion': () => fromArt('Industry/construction.webp'),
  'business-outgrown-spreadsheets': spreadsheets,
  'cmms-vs-field-service-management-software': cmmsVsFsm,
  'manufacturing-operations-management-mom-vs-mes-vs-erp': mom,
  'predictive-maintenance-application-sensor-to-work-order': predictive,
  'warehouse-slotting-optimization': slotting,
  'travel-agency-operations-automation': travel,
  'field-service-dispatch-optimization-hvac': dispatch,
}

for (const [slug, make] of Object.entries(COVERS)) {
  const out = await make()
  const input = typeof out === 'string' ? Buffer.from(out) : out
  await sharp(input).resize(W, H, { fit: 'cover' }).webp({ quality: 80 }).toFile(path.join(ROOT, 'blog', `${slug}.webp`))
  console.log('✓', slug)
}
