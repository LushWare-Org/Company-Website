// Renders the original Deep Tech artwork (service heroes,
// Open Graph images, blog covers) from code, so every image is computed from
// the technique it illustrates: a Joukowski airfoil flow field for Scientific
// AI, an A* plan with a LiDAR scan for Robotics, and so on. No text is drawn.
//
//   node scripts/generate-deeptech-art.mjs
//
// Outputs (WebP/JPEG, already web-sized):
//   public/deep-tech/<service>.webp            1600×900 page hero
//   public/deep-tech/deep-tech-overview.webp   1600×900 hub hero (mosaic)
//   public/og/deep-tech-<service>.jpg          1200×630 social share
//   public/og/deep-tech.jpg                    1200×630 hub share
//   public/blog/<post>.webp                    1600×900 blog covers

import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public')
const W = 2400
const H = 1350

/* ── helpers ─────────────────────────────────────────────────────── */
const rng = (seed) => () => {
  seed |= 0
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const n1 = (v) => Math.round(v * 10) / 10
const pts = (arr) => arr.map(([x, y]) => `${n1(x)},${n1(y)}`).join(' ')
const pathD = (arr) => arr.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join('')
const lerp = (a, b, t) => a + (b - a) * t
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
const mix = (a, b, t) => {
  const [r1, g1, b1] = hex(a)
  const [r2, g2, b2] = hex(b)
  const h = (v) => Math.round(v).toString(16).padStart(2, '0')
  return `#${h(lerp(r1, r2, t))}${h(lerp(g1, g2, t))}${h(lerp(b1, b2, t))}`
}
/** Piecewise colour ramp over stops [[t, colour], …]. */
const ramp = (stops, t) => {
  t = Math.max(0, Math.min(1, t))
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) {
      const [t0, c0] = stops[i - 1]
      const [t1, c1] = stops[i]
      return mix(c0, c1, (t - t0) / (t1 - t0 || 1))
    }
  }
  return stops[stops.length - 1][1]
}
const THERMAL = [
  [0, '#1d4ed8'],
  [0.35, '#0ea5a4'],
  [0.6, '#34d399'],
  [0.8, '#fbbf24'],
  [1, '#ef4444'],
]

function frame({ accent, seed, body, bg = ['#0b2a22', '#05140f', '#020806'], w = W, h = H }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="42%" r="78%"><stop offset="0" stop-color="${bg[0]}"/><stop offset="0.55" stop-color="${bg[1]}"/><stop offset="1" stop-color="${bg[2]}"/></radialGradient>
    <radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${accent}" stop-opacity="0.32"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
    <radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset="0.62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.78"/></radialGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${accent}" stop-opacity="0.55"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></linearGradient>
    <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3b37"/><stop offset="1" stop-color="#0c1714"/></linearGradient>
    <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f2a23" stop-opacity="0.85"/><stop offset="1" stop-color="#061410" stop-opacity="0.85"/></linearGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="bigglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${seed}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0"/></filter>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="#34d399" stroke-opacity="0.05" stroke-width="1"/></pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>
  ${body}
  <rect width="100%" height="100%" fill="url(#vig)"/>
  <rect width="100%" height="100%" filter="url(#grain)"/>
</svg>`
}

/** Text-free HUD panel: rounded card with a sparkline or bar chart. */
function hudPanel(x, y, w, h, accent, r, kind = 'line', anomaly = false) {
  let inner = ''
  const px = x + 22
  const pw = w - 44
  const py = y + 30
  const ph = h - 54
  if (kind === 'line') {
    const series = []
    let v = 0.5
    for (let i = 0; i <= 60; i++) {
      v += (r() - 0.5) * 0.12
      v = Math.max(0.2, Math.min(0.8, v))
      let vv = v
      if (anomaly && i >= 44 && i <= 47) vv = 0.08 + (i === 45 ? -0.05 : 0)
      series.push([px + (pw * i) / 60, py + ph * vv])
    }
    if (anomaly) {
      const ax = px + (pw * 44) / 60
      inner += `<rect x="${n1(ax - 6)}" y="${py - 6}" width="${n1((pw * 4) / 60 + 12)}" height="${ph + 12}" fill="#ef4444" fill-opacity="0.14" rx="4"/>`
      inner += `<circle cx="${n1(px + (pw * 45) / 60)}" cy="${n1(py + ph * 0.03)}" r="9" fill="none" stroke="#f87171" stroke-width="3" filter="url(#glow)"/>`
    }
    inner += `<path d="${pathD(series)}" fill="none" stroke="${accent}" stroke-width="3" stroke-linejoin="round" filter="url(#glow)"/>`
    inner += `<path d="${pathD([[px, py + ph * 0.25], [px + pw, py + ph * 0.25]])}" stroke="${accent}" stroke-opacity="0.25" stroke-dasharray="6 8" stroke-width="2"/>`
  } else {
    const bars = 9
    for (let i = 0; i < bars; i++) {
      const bh = ph * (0.2 + r() * 0.8)
      const bw = pw / bars - 8
      inner += `<rect x="${n1(px + i * (pw / bars))}" y="${n1(py + ph - bh)}" width="${n1(bw)}" height="${n1(bh)}" rx="3" fill="${accent}" fill-opacity="${n1(0.25 + r() * 0.6)}"/>`
    }
  }
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="url(#panel)" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
    <rect x="${x + 22}" y="${y + 13}" width="${n1(w * 0.28)}" height="6" rx="3" fill="${accent}" fill-opacity="0.55"/>
    <rect x="${x + 30 + w * 0.28}" y="${y + 13}" width="${n1(w * 0.12)}" height="6" rx="3" fill="#ffffff" fill-opacity="0.18"/>${inner}</g>`
}

function hudCorners(accent, m = 54, l = 70, w = W, h = H) {
  const c = [
    [m, m, 1, 1],
    [w - m, m, -1, 1],
    [m, h - m, 1, -1],
    [w - m, h - m, -1, -1],
  ]
  return c
    .map(([x, y, sx, sy]) => `<path d="M${x} ${y + sy * l}V${y}H${x + sx * l}" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="3"/>`)
    .join('')
}

/* ── 1. Computer vision: inspection line ─────────────────────────── */
function computerVision({ seed = 1, mode = 'both' } = {}) {
  const r = rng(seed)
  const A = '#22d3ee'
  const M = [1, -0.33, 0.55, 0.42, -100, 1050] // belt plane → screen
  const P = (u, v) => [M[0] * u + M[2] * v + M[4], M[1] * u + M[3] * v + M[5]]
  const L = 3000
  const BW = 520
  let s = ''
  // belt body + side rail
  const c = [P(0, 0), P(L, 0), P(L, BW), P(0, BW)]
  s += `<polygon points="${pts([P(0, BW), P(L, BW), [P(L, BW)[0], P(L, BW)[1] + 60], [P(0, BW)[0], P(0, BW)[1] + 60]])}" fill="#06100d" stroke="${A}" stroke-opacity="0.25" stroke-width="2"/>`
  s += `<polygon points="${pts(c)}" fill="#0b1c18" stroke="${A}" stroke-opacity="0.55" stroke-width="3"/>`
  s += `<g transform="matrix(${M.join(' ')})">`
  for (let u = 0; u < L; u += 55) s += `<line x1="${u}" y1="6" x2="${u}" y2="${BW - 6}" stroke="#ffffff" stroke-opacity="0.04" stroke-width="3"/>`
  s += `</g>`
  // light cone from the camera onto the belt
  const cam = [1520, 150]
  const u1 = 1330
  const u2 = 1700
  const foot = [P(u1, 0), P(u2, 0), P(u2, BW), P(u1, BW)]
  s += `<polygon points="${pts([cam, foot[0], foot[1], foot[2], foot[3]])}" fill="url(#beam)" opacity="0.55"/>`
  s += `<polygon points="${pts(foot)}" fill="${A}" fill-opacity="0.08"/>`
  // parts
  const boards = []
  for (let i = 0; i < 7; i++) {
    const u = 140 + i * 420 + (r() - 0.5) * 40
    const v = 90 + r() * 60
    boards.push({ u, v, w: 300, h: 330, defect: i === 3 })
  }
  s += `<g transform="matrix(${M.join(' ')})">`
  for (const b of boards) {
    s += `<rect x="${b.u + 10}" y="${b.v + 14}" width="${b.w}" height="${b.h}" rx="10" fill="#000" fill-opacity="0.45"/>`
    s += `<rect x="${b.u}" y="${b.v}" width="${b.w}" height="${b.h}" rx="10" fill="#0d3b2f" stroke="#34d399" stroke-opacity="0.5" stroke-width="2"/>`
    // traces
    for (let k = 0; k < 9; k++) {
      const y = b.v + 30 + k * 32
      const xm = b.u + 40 + r() * 140
      s += `<path d="M${b.u + 18} ${y}H${n1(xm)}l24 18H${b.u + b.w - 18}" fill="none" stroke="#fbbf24" stroke-opacity="0.35" stroke-width="2.5"/>`
    }
    // chips
    s += `<rect x="${b.u + 90}" y="${b.v + 95}" width="120" height="120" rx="6" fill="#071311" stroke="#94a3b8" stroke-opacity="0.5" stroke-width="2"/>`
    for (let k = 0; k < 6; k++) {
      s += `<rect x="${b.u + 100 + k * 19}" y="${b.v + 82}" width="8" height="12" fill="#cbd5e1" fill-opacity="0.55"/>`
      s += `<rect x="${b.u + 100 + k * 19}" y="${b.v + 216}" width="8" height="12" fill="#cbd5e1" fill-opacity="0.55"/>`
    }
    s += `<rect x="${b.u + 30}" y="${b.v + 250}" width="60" height="40" rx="4" fill="#0b1512" stroke="#94a3b8" stroke-opacity="0.4"/>`
    s += `<rect x="${b.u + 210}" y="${b.v + 250}" width="60" height="40" rx="4" fill="#0b1512" stroke="#94a3b8" stroke-opacity="0.4"/>`
    for (let k = 0; k < 5; k++) s += `<circle cx="${b.u + 40 + k * 55}" cy="${b.v + 20}" r="6" fill="#e2e8f0" fill-opacity="0.5"/>`
    if (b.defect) {
      s += `<circle cx="${b.u + 245}" cy="${b.v + 150}" r="46" fill="#ef4444" fill-opacity="0.22" filter="url(#soft)"/>`
      s += `<path d="M${b.u + 225} ${b.v + 128}l18 20-6 10 22 16" fill="none" stroke="#f87171" stroke-width="4"/>`
    }
    // tracking trail
    s += `<line x1="${b.u - 260}" y1="${b.v + b.h / 2}" x2="${b.u - 20}" y2="${b.v + b.h / 2}" stroke="${A}" stroke-opacity="0.45" stroke-width="3" stroke-dasharray="4 14"/>`
    if (mode !== 'boxes') {
      s += `<rect x="${b.u - 6}" y="${b.v - 6}" width="${b.w + 12}" height="${b.h + 12}" rx="14" fill="${b.defect ? '#ef4444' : A}" fill-opacity="${mode === 'masks' ? 0.3 : 0.12}" stroke="${b.defect ? '#f87171' : A}" stroke-opacity="0.7" stroke-width="2"/>`
      if (mode === 'masks') {
        s += `<rect x="${b.u + 90}" y="${b.v + 95}" width="120" height="120" rx="6" fill="#a78bfa" fill-opacity="0.45"/>`
        s += `<rect x="${b.u + 30}" y="${b.v + 250}" width="60" height="40" rx="4" fill="#fbbf24" fill-opacity="0.4"/>`
        s += `<rect x="${b.u + 210}" y="${b.v + 250}" width="60" height="40" rx="4" fill="#fbbf24" fill-opacity="0.4"/>`
      }
    }
  }
  s += `</g>`
  // scan line
  s += `<polygon points="${pts([P(1515, -10), P(1525, -10), P(1525, BW + 10), P(1515, BW + 10)])}" fill="${A}" filter="url(#bigglow)"/>`
  // axis-aligned detection boxes in screen space
  if (mode !== 'masks') {
    for (const b of boards) {
      const cs = [P(b.u, b.v), P(b.u + b.w, b.v), P(b.u + b.w, b.v + b.h), P(b.u, b.v + b.h)]
      const x0 = Math.min(...cs.map((p) => p[0])) - 14
      const x1 = Math.max(...cs.map((p) => p[0])) + 14
      const y0 = Math.min(...cs.map((p) => p[1])) - 14
      const y1 = Math.max(...cs.map((p) => p[1])) + 14
      if (x1 < 0 || x0 > W) continue
      const col = b.defect ? '#f87171' : A
      const l = 34
      s += `<g filter="url(#glow)" stroke="${col}" stroke-width="4" fill="none">
        <path d="M${n1(x0)} ${n1(y0 + l)}V${n1(y0)}H${n1(x0 + l)}"/><path d="M${n1(x1 - l)} ${n1(y0)}H${n1(x1)}V${n1(y0 + l)}"/>
        <path d="M${n1(x0)} ${n1(y1 - l)}V${n1(y1)}H${n1(x0 + l)}"/><path d="M${n1(x1 - l)} ${n1(y1)}H${n1(x1)}V${n1(y1 - l)}"/></g>`
      s += `<rect x="${n1(x0)}" y="${n1(y0 - 22)}" width="${n1((x1 - x0) * 0.5)}" height="10" rx="5" fill="${col}" fill-opacity="0.25"/>`
      s += `<rect x="${n1(x0)}" y="${n1(y0 - 22)}" width="${n1((x1 - x0) * 0.5 * (b.defect ? 0.93 : 0.75 + r() * 0.2))}" height="10" rx="5" fill="${col}"/>`
      if (b.defect) {
        const [dx, dy] = P(b.u + 245, b.v + 150)
        s += `<g stroke="#f87171" stroke-width="3" filter="url(#glow)"><circle cx="${n1(dx)}" cy="${n1(dy)}" r="38" fill="none"/><path d="M${n1(dx - 60)} ${n1(dy)}h40M${n1(dx + 20)} ${n1(dy)}h40M${n1(dx)} ${n1(dy - 60)}v40M${n1(dx)} ${n1(dy + 20)}v40"/></g>`
      }
    }
  }
  // camera housing
  s += `<circle cx="${cam[0]}" cy="${cam[1]}" r="160" fill="url(#halo)"/>`
  s += `<rect x="${cam[0] - 120}" y="${cam[1] - 130}" width="240" height="120" rx="18" fill="url(#steel)" stroke="${A}" stroke-opacity="0.5" stroke-width="2"/>`
  s += `<rect x="${cam[0] - 8}" y="0" width="16" height="${cam[1] - 130}" fill="#1f2d2a"/>`
  s += `<circle cx="${cam[0]}" cy="${cam[1] - 10}" r="44" fill="#020806" stroke="#94a3b8" stroke-opacity="0.6" stroke-width="5"/>`
  s += `<circle cx="${cam[0]}" cy="${cam[1] - 10}" r="22" fill="${A}" filter="url(#bigglow)"/>`
  s += `<circle cx="${cam[0] - 90}" cy="${cam[1] - 100}" r="6" fill="#34d399" filter="url(#glow)"/>`
  s += hudPanel(110, 110, 440, 190, A, r, 'bars')
  s += hudPanel(110, 330, 440, 190, A, r, 'line')
  s += hudCorners(A)
  return frame({ accent: A, seed, body: s, bg: ['#0a2530', '#04121a', '#02070a'] })
}

/* ── 2. Digital twin: building with thermal + airflow overlays ───── */
function iso(cx, cy, k = 1) {
  return (x, y, z = 0) => [cx + (x - y) * 0.866 * k, cy + (x + y) * 0.5 * k - z * k]
}
function digitalTwin({ seed = 2 } = {}) {
  const r = rng(seed)
  const A = '#34d399'
  const B = '#22d3ee'
  const I = iso(1240, 520, 0.92)
  const FX = 720
  const FY = 500
  const FH = 105
  const FLOORS = 5
  let s = ''
  // ground grid
  for (let g = -800; g <= 1600; g += 80) {
    const o = Math.max(0, 0.16 - Math.abs(g - 360) / 9000)
    s += `<path d="${pathD([I(g, -700), I(g, 1300)])}" stroke="${A}" stroke-opacity="${n1(o * 100) / 100}" stroke-width="1.5"/>`
    s += `<path d="${pathD([I(-800, g), I(1600, g)])}" stroke="${A}" stroke-opacity="${n1(o * 100) / 100}" stroke-width="1.5"/>`
  }
  s += `<ellipse cx="${I(FX / 2, FY / 2)[0]}" cy="${I(FX / 2, FY / 2)[1] + 40}" rx="820" ry="300" fill="url(#halo)"/>`
  // hot spots for the thermal field
  const spots = Array.from({ length: 6 }, () => ({ x: r() * FX, y: r() * FY, a: 0.4 + r() * 0.6, s: 90 + r() * 120, f: Math.floor(r() * FLOORS) }))
  const temp = (x, y, f) => {
    let t = 0.25 + 0.1 * Math.sin(x / 120 + f) * Math.cos(y / 140)
    for (const sp of spots) t += sp.a * Math.exp(-((x - sp.x) ** 2 + (y - sp.y) ** 2) / (2 * sp.s ** 2)) * (sp.f === f ? 1 : 0.35)
    return t
  }
  // back edges
  s += `<path d="${pathD([I(0, 0, 0), I(0, 0, FH * FLOORS)])}" stroke="${A}" stroke-opacity="0.35" stroke-width="2"/>`
  for (let f = 0; f <= FLOORS; f++) {
    const z = f * FH
    if (f < FLOORS) {
      const NX = 16
      const NY = 11
      for (let i = 0; i < NX; i++)
        for (let j = 0; j < NY; j++) {
          const x0 = (FX * i) / NX
          const x1 = (FX * (i + 1)) / NX
          const y0 = (FY * j) / NY
          const y1 = (FY * (j + 1)) / NY
          const t = temp((x0 + x1) / 2, (y0 + y1) / 2, f)
          s += `<polygon points="${pts([I(x0, y0, z), I(x1, y0, z), I(x1, y1, z), I(x0, y1, z)])}" fill="${ramp(THERMAL, t)}" fill-opacity="0.42"/>`
        }
    }
    s += `<polygon points="${pts([I(0, 0, z), I(FX, 0, z), I(FX, FY, z), I(0, FY, z)])}" fill="none" stroke="${A}" stroke-opacity="${f === FLOORS ? 0.9 : 0.55}" stroke-width="${f === FLOORS ? 3 : 2}" filter="url(#glow)"/>`
  }
  // sensors
  for (let k = 0; k < 18; k++) {
    const f = Math.floor(r() * FLOORS)
    const [x, y] = I(40 + r() * (FX - 80), 40 + r() * (FY - 80), f * FH + 46)
    s += `<line x1="${n1(x)}" y1="${n1(y)}" x2="${n1(x)}" y2="${n1(y + 46 * 0.92)}" stroke="#ffffff" stroke-opacity="0.25"/>`
    s += `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="30" ry="15" fill="none" stroke="${B}" stroke-opacity="0.5" stroke-width="2"/>`
    s += `<circle cx="${n1(x)}" cy="${n1(y)}" r="6" fill="#ecfeff" filter="url(#glow)"/>`
  }
  // facades (front faces x=FX and y=FY), translucent glass with mullions
  for (let f = 0; f < FLOORS; f++) {
    const z0 = f * FH
    const z1 = z0 + FH
    s += `<polygon points="${pts([I(FX, 0, z0), I(FX, FY, z0), I(FX, FY, z1), I(FX, 0, z1)])}" fill="${A}" fill-opacity="0.05"/>`
    s += `<polygon points="${pts([I(0, FY, z0), I(FX, FY, z0), I(FX, FY, z1), I(0, FY, z1)])}" fill="${B}" fill-opacity="0.04"/>`
  }
  for (let x = 0; x <= FX; x += 60) s += `<path d="${pathD([I(x, FY, 0), I(x, FY, FH * FLOORS)])}" stroke="${A}" stroke-opacity="0.22" stroke-width="1.5"/>`
  for (let y = 0; y <= FY; y += 60) s += `<path d="${pathD([I(FX, y, 0), I(FX, y, FH * FLOORS)])}" stroke="${A}" stroke-opacity="0.22" stroke-width="1.5"/>`
  for (const [x, y] of [[FX, 0], [FX, FY], [0, FY]]) s += `<path d="${pathD([I(x, y, 0), I(x, y, FH * FLOORS)])}" stroke="${A}" stroke-width="3" filter="url(#glow)"/>`
  // rooftop HVAC units
  const top = FH * FLOORS
  const box = (x, y, w, d, h, col) => {
    const z = top
    return `<polygon points="${pts([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])}" fill="#1c2b27" stroke="${col}" stroke-opacity="0.8" stroke-width="2"/>
      <polygon points="${pts([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])}" fill="#0f1a17" stroke="${col}" stroke-opacity="0.6" stroke-width="2"/>
      <polygon points="${pts([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])}" fill="#13211d" stroke="${col}" stroke-opacity="0.6" stroke-width="2"/>`
  }
  s += box(80, 80, 180, 140, 60, B)
  s += box(360, 90, 150, 150, 70, B)
  s += box(560, 300, 110, 140, 50, A)
  for (const [x, y] of [[170, 150], [435, 165]]) {
    const [cx, cy] = I(x, y, top + 66)
    s += `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="46" ry="23" fill="#020806" stroke="${B}" stroke-width="2"/><ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="16" ry="8" fill="${B}" filter="url(#glow)"/>`
  }
  s += `<path d="${pathD([I(260, 150, top + 20), I(360, 160, top + 20), I(360, 360, top + 20), I(560, 360, top + 20)])}" fill="none" stroke="${B}" stroke-opacity="0.7" stroke-width="10" stroke-linejoin="round"/>`
  // airflow streamlines around the building
  for (let k = 0; k < 9; k++) {
    const z = 60 + k * 58
    const off = 90 + k * 14
    const line = []
    for (let t = 0; t <= 1.001; t += 0.02) {
      // follow an offset loop around the two visible faces
      const x = t < 0.5 ? lerp(-200, FX + off, t * 2) : FX + off - Math.sin((t - 0.5) * Math.PI) * 30
      const y = t < 0.5 ? FY + off + Math.sin(t * 2 * Math.PI) * 40 : lerp(FY + off, -260, (t - 0.5) * 2)
      line.push(I(x, y, z + Math.sin(t * 9 + k) * 12))
    }
    s += `<path d="${pathD(line)}" fill="none" stroke="${k % 3 === 0 ? '#fbbf24' : B}" stroke-opacity="${0.25 + (k % 3) * 0.15}" stroke-width="3" stroke-dasharray="${18 + k * 2} 16" filter="url(#glow)"/>`
  }
  // sync beams up to the twin core
  const core = [2050, 210]
  s += `<circle cx="${core[0]}" cy="${core[1]}" r="190" fill="url(#halo)"/>`
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2
    const p = (rr) => [core[0] + Math.cos(a) * rr, core[1] + Math.sin(a) * rr * 0.9]
    s += `<polygon points="${pts([p(70), [core[0] + Math.cos(a + 1.047) * 70, core[1] + Math.sin(a + 1.047) * 63], core])}" fill="${A}" fill-opacity="${0.1 + (k % 2) * 0.12}" stroke="${A}" stroke-opacity="0.8" stroke-width="2"/>`
  }
  s += `<circle cx="${core[0]}" cy="${core[1]}" r="12" fill="#ecfdf5" filter="url(#bigglow)"/>`
  for (const [x, y] of [[0, 0], [FX, 0], [FX, FY]]) {
    const [px, py] = I(x, y, top)
    s += `<path d="M${n1(px)} ${n1(py)}Q${n1((px + core[0]) / 2)} ${n1(Math.min(py, core[1]) - 120)} ${core[0]} ${core[1]}" fill="none" stroke="${A}" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="3 10"/>`
  }
  s += hudPanel(110, 110, 420, 180, A, r, 'line')
  s += hudPanel(110, 320, 420, 180, B, r, 'bars')
  s += hudPanel(1880, 1050, 420, 180, '#fbbf24', r, 'line', true)
  s += hudCorners(A)
  return frame({ accent: A, seed, body: s })
}

/* ── 3. Multimodal AI: four modalities → transformer → embeddings ── */
function multimodal({ seed = 3 } = {}) {
  const r = rng(seed)
  const A = '#a78bfa'
  const C = { text: '#a78bfa', audio: '#22d3ee', image: '#34d399', video: '#fbbf24' }
  let s = ''
  const lane = (y, col) => `<rect x="140" y="${y}" width="640" height="200" rx="20" fill="url(#panel)" stroke="${col}" stroke-opacity="0.4" stroke-width="2"/>`
  const ys = [150, 410, 670, 930]
  // text lane: token pills
  s += lane(ys[0], C.text)
  for (let row = 0; row < 4; row++) {
    let x = 175
    while (x < 730) {
      const w = 34 + r() * 90
      if (x + w > 745) break
      const hot = r() < 0.18
      s += `<rect x="${n1(x)}" y="${ys[0] + 32 + row * 38}" width="${n1(w)}" height="20" rx="10" fill="${C.text}" fill-opacity="${hot ? 0.95 : 0.22 + r() * 0.2}"${hot ? ' filter="url(#glow)"' : ''}/>`
      x += w + 12
    }
  }
  // audio lane: mirrored spectrum bars
  s += lane(ys[1], C.audio)
  for (let i = 0; i < 112; i++) {
    const x = 175 + i * 5.3
    const env = Math.sin((i / 112) * Math.PI) ** 0.6
    const a = env * (0.35 + 0.65 * Math.abs(Math.sin(i * 0.31) * Math.cos(i * 0.07) + 0.3 * Math.sin(i * 0.9)))
    const h = 8 + a * 78
    s += `<rect x="${n1(x)}" y="${n1(ys[1] + 100 - h)}" width="3" height="${n1(h * 2)}" rx="1.5" fill="${C.audio}" fill-opacity="${n1(0.35 + a * 0.6)}"/>`
  }
  // image lane: patch grid of a mountain scene
  s += lane(ys[2], C.image)
  const pc = 12
  const pr = 4
  for (let i = 0; i < pc; i++)
    for (let j = 0; j < pr; j++) {
      const u = i / pc
      const v = j / pr
      const ridge = 0.45 + 0.2 * Math.sin(u * 7) + 0.12 * Math.cos(u * 17)
      const col = v < ridge - 0.25 ? mix('#0c4a6e', '#38bdf8', v) : v < ridge ? mix('#065f46', '#34d399', 1 - v) : mix('#064e3b', '#022c22', v)
      s += `<rect x="${175 + i * 48}" y="${ys[2] + 26 + j * 38}" width="42" height="33" rx="5" fill="${col}" stroke="${C.image}" stroke-opacity="${j === 1 && i % 4 === 1 ? 0.9 : 0.15}" stroke-width="2"/>`
    }
  // video lane: film strip
  s += lane(ys[3], C.video)
  for (let i = 0; i < 4; i++) {
    const x = 180 + i * 148
    s += `<rect x="${x}" y="${ys[3] + 38}" width="130" height="124" rx="10" fill="#071311" stroke="${C.video}" stroke-opacity="0.55" stroke-width="2"/>`
    s += `<circle cx="${x + 30 + i * 22}" cy="${ys[3] + 112 - i * 12}" r="${22 + i * 3}" fill="${C.video}" fill-opacity="0.55" filter="url(#glow)"/>`
    s += `<path d="M${x + 10} ${ys[3] + 150}l40-40 30 26 20-16 20 30" fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2"/>`
    for (let k = 0; k < 5; k++) {
      s += `<rect x="${x + 10 + k * 24}" y="${ys[3] + 18}" width="12" height="10" rx="2" fill="#ffffff" fill-opacity="0.15"/>`
      s += `<rect x="${x + 10 + k * 24}" y="${ys[3] + 172}" width="12" height="10" rx="2" fill="#ffffff" fill-opacity="0.15"/>`
    }
  }
  // token nodes into the transformer
  const inX = 960
  const outX = 1480
  const N = 16
  const nodeY = (i) => 200 + i * 62
  const mods = ['text', 'audio', 'image', 'video']
  for (let i = 0; i < N; i++) {
    const m = mods[Math.floor(i / 4)]
    const sy = ys[Math.floor(i / 4)] + 40 + (i % 4) * 38
    s += `<path d="M780 ${sy}C870 ${sy} 870 ${nodeY(i)} ${inX} ${nodeY(i)}" fill="none" stroke="${C[m]}" stroke-opacity="0.45" stroke-width="2"/>`
  }
  // stacked layers
  for (let l = 0; l < 6; l++) {
    const x = 1040 + l * 62
    s += `<polygon points="${pts([[x, 170], [x + 40, 140], [x + 40, 1170], [x, 1200]])}" fill="${A}" fill-opacity="${0.06 + l * 0.02}" stroke="${A}" stroke-opacity="0.55" stroke-width="2"/>`
  }
  // attention lines
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const w = Math.exp(-((i - j) ** 2) / 18) * r() + (r() < 0.05 ? 0.8 : 0)
      if (w < 0.35) continue
      s += `<path d="M${inX} ${nodeY(i)}C1200 ${nodeY(i)} 1240 ${nodeY(j)} ${outX} ${nodeY(j)}" fill="none" stroke="${C[mods[Math.floor(i / 4)]]}" stroke-opacity="${n1(w * 0.5 * 100) / 100}" stroke-width="${n1(1 + w * 2.5)}"/>`
    }
  for (let i = 0; i < N; i++) {
    const col = C[mods[Math.floor(i / 4)]]
    s += `<circle cx="${inX}" cy="${nodeY(i)}" r="9" fill="${col}" filter="url(#glow)"/>`
    s += `<circle cx="${outX}" cy="${nodeY(i)}" r="9" fill="#ede9fe" stroke="${A}" stroke-width="3" filter="url(#glow)"/>`
  }
  // shared embedding space
  const ec = [1950, 680]
  s += `<circle cx="${ec[0]}" cy="${ec[1]}" r="420" fill="url(#halo)"/>`
  const rot = 0.6
  const proj = ([x, y, z]) => {
    const xr = x * Math.cos(rot) - z * Math.sin(rot)
    const zr = x * Math.sin(rot) + z * Math.cos(rot)
    const k = 1 / (1 + zr / 1400)
    return [ec[0] + xr * k, ec[1] + (y * 0.85 + zr * 0.25) * k, k]
  }
  const centers = { text: [-170, -150, 0], audio: [170, -120, 90], image: [-140, 150, 60], video: [170, 160, -60] }
  const pts3 = []
  for (const m of mods) {
    for (let k = 0; k < 70; k++) {
      const g = () => (r() + r() + r() - 1.5) * 95
      const pull = k < 18 ? 0.25 : 1 // some points sit in the shared centre: aligned concepts
      pts3.push({ m, p: centers[m].map((c) => c * pull + g()) })
    }
  }
  // axes
  for (const ax of [[260, 0, 0], [0, 260, 0], [0, 0, 260]]) {
    const a = proj(ax.map((v) => -v))
    const b = proj(ax)
    s += `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="#ffffff" stroke-opacity="0.15" stroke-width="2"/>`
  }
  // cross-modal alignment links
  const shared = pts3.filter((_, i) => i % 70 < 18)
  for (let i = 0; i < shared.length; i += 3) {
    const j = (i + 25) % shared.length
    const a = proj(shared[i].p)
    const b = proj(shared[j].p)
    s += `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="#ffffff" stroke-opacity="0.18" stroke-width="1.5"/>`
  }
  for (const q of pts3.sort((a, b) => proj(b.p)[2] - proj(a.p)[2])) {
    const [x, y, k] = proj(q.p)
    s += `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(4 + k * 4)}" fill="${C[q.m]}" fill-opacity="${n1(0.5 + k * 0.4)}"/>`
  }
  s += `<circle cx="${ec[0]}" cy="${ec[1]}" r="16" fill="#f5f3ff" filter="url(#bigglow)"/>`
  for (let i = 0; i < N; i += 3) s += `<path d="M${outX} ${nodeY(i)}C1650 ${nodeY(i)} 1700 ${ec[1]} ${ec[0] - 60} ${ec[1]}" fill="none" stroke="${A}" stroke-opacity="0.25" stroke-width="2" stroke-dasharray="4 10"/>`
  s += hudCorners(A)
  return frame({ accent: A, seed, body: s, bg: ['#1a1433', '#0a0818', '#04030a'] })
}

/* ── 4. Scientific AI: Joukowski airfoil potential flow + O-grid ── */
function scientific({ seed = 4, alphaDeg = 8 } = {}) {
  const r = rng(seed)
  const A = '#fbbf24'
  const z0 = { x: -0.1, y: 0.1 } // circle centre in the ζ-plane
  const a = Math.hypot(1 - z0.x, z0.y) // passes through ζ = 1 (sharp trailing edge)
  const alpha = (alphaDeg * Math.PI) / 180
  const beta = Math.asin(z0.y / a)
  const U = 1
  const G = 4 * Math.PI * U * a * Math.sin(alpha + beta) // Kutta condition
  const cx = 1180
  const cy = 700
  const S = 290
  // complex helpers
  const cm = (p, q) => ({ x: p.x * q.x - p.y * q.y, y: p.x * q.y + p.y * q.x })
  const cd = (p, q) => {
    const d = q.x * q.x + q.y * q.y
    return { x: (p.x * q.x + p.y * q.y) / d, y: (p.y * q.x - p.x * q.y) / d }
  }
  const dW = (zeta) => {
    const w = { x: zeta.x - z0.x, y: zeta.y - z0.y }
    const e1 = { x: Math.cos(-alpha), y: Math.sin(-alpha) }
    const e2 = { x: Math.cos(alpha) * a * a, y: Math.sin(alpha) * a * a }
    const t2 = cd(e2, cm(w, w))
    const t3 = cd({ x: 0, y: G / (2 * Math.PI) }, w)
    return { x: U * e1.x - t2.x + t3.x, y: U * e1.y - t2.y + t3.y }
  }
  const jouk = (zeta) => {
    const inv = cd({ x: 1, y: 0 }, zeta)
    return { x: zeta.x + inv.x, y: zeta.y + inv.y }
  }
  const toScreen = (zeta) => {
    const z = jouk(zeta)
    const ca = Math.cos(-alpha)
    const sa = Math.sin(-alpha)
    return [cx + (z.x * ca - z.y * sa) * S, cy - (z.x * sa + z.y * ca) * S]
  }
  const speed = (zeta) => {
    const v = dW(zeta)
    const zz = cm(zeta, zeta)
    const dz = { x: 1 - cd({ x: 1, y: 0 }, zz).x, y: -cd({ x: 1, y: 0 }, zz).y }
    return Math.hypot(v.x, v.y) / Math.max(0.05, Math.hypot(dz.x, dz.y))
  }
  let s = ''
  // O-grid mesh around the body
  for (let k = 1; k <= 16; k++) {
    const rr = a * (1 + 0.035 * k ** 1.45)
    const ring = []
    for (let i = 0; i <= 240; i++) {
      const t = (i / 240) * Math.PI * 2
      ring.push(toScreen({ x: z0.x + rr * Math.cos(t), y: z0.y + rr * Math.sin(t) }))
    }
    s += `<path d="${pathD(ring)}" fill="none" stroke="${A}" stroke-opacity="${n1((0.22 - k * 0.011) * 100) / 100}" stroke-width="1.4"/>`
  }
  for (let i = 0; i < 96; i++) {
    const t = (i / 96) * Math.PI * 2
    const ray = []
    for (let k = 0; k <= 16; k++) {
      const rr = a * (1 + 0.035 * k ** 1.45)
      ray.push(toScreen({ x: z0.x + rr * Math.cos(t), y: z0.y + rr * Math.sin(t) }))
    }
    s += `<path d="${pathD(ray)}" fill="none" stroke="${A}" stroke-opacity="0.12" stroke-width="1.2"/>`
  }
  // streamlines, integrated in the ζ-plane and mapped through the transform
  const FLOW = [
    [0, '#1d4ed8'],
    [0.3, '#22d3ee'],
    [0.5, '#34d399'],
    [0.72, '#fbbf24'],
    [1, '#ef4444'],
  ]
  const dir = { x: Math.cos(alpha), y: Math.sin(alpha) }
  const nrm = { x: -dir.y, y: dir.x }
  for (let k = -26; k <= 26; k++) {
    const off = k * 0.15 + 0.0371
    let p = { x: z0.x - dir.x * 9 + nrm.x * off, y: z0.y - dir.y * 9 + nrm.y * off }
    const line = []
    for (let step = 0; step < 2600; step++) {
      const v = dW(p)
      const vx = v.x
      const vy = -v.y
      const m = Math.hypot(vx, vy) || 1e-6
      const h = 0.012
      p = { x: p.x + (vx / m) * h, y: p.y + (vy / m) * h }
      const rr = Math.hypot(p.x - z0.x, p.y - z0.y)
      if (rr < a * 1.003) break
      line.push({ s: toScreen(p), q: speed(p) })
      const along = (p.x - z0.x) * dir.x + (p.y - z0.y) * dir.y
      if (along > 9) break
    }
    for (let i = 0; i + 1 < line.length; i += 8) {
      const seg = line.slice(i, i + 9)
      const q = seg.reduce((t, e) => t + e.q, 0) / seg.length
      const col = ramp(FLOW, (q - 0.4) / 1.6)
      s += `<path d="${pathD(seg.map((e) => e.s))}" fill="none" stroke="${col}" stroke-opacity="${Math.abs(k) < 6 ? 0.95 : 0.6}" stroke-width="${Math.abs(k) < 6 ? 3.2 : 2.4}" stroke-linecap="round"/>`
    }
  }
  // airfoil body
  const body = []
  const cp = []
  for (let i = 0; i <= 360; i++) {
    const t = (i / 360) * Math.PI * 2
    const zeta = { x: z0.x + a * Math.cos(t), y: z0.y + a * Math.sin(t) }
    body.push(toScreen(zeta))
    const zeta2 = { x: z0.x + a * 1.004 * Math.cos(t), y: z0.y + a * 1.004 * Math.sin(t) }
    const q = Math.min(2.6, speed(zeta2))
    cp.push({ x: jouk(zeta).x, cp: 1 - q * q, upper: Math.sin(t) > 0 })
  }
  s += `<polygon points="${pts(body)}" fill="#05100c" stroke="${A}" stroke-width="5" filter="url(#bigglow)"/>`
  // pressure-coefficient panel (−Cp along the chord, upper and lower surface)
  const px = 130
  const py = 980
  const pw = 560
  const ph = 250
  s += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="16" fill="url(#panel)" stroke="${A}" stroke-opacity="0.35" stroke-width="2"/>`
  s += `<line x1="${px + 30}" y1="${py + ph * 0.62}" x2="${px + pw - 30}" y2="${py + ph * 0.62}" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2"/>`
  s += `<line x1="${px + 30}" y1="${py + 25}" x2="${px + 30}" y2="${py + ph - 25}" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2"/>`
  const xs = cp.map((c) => c.x)
  const xmin = Math.min(...xs)
  const xmax = Math.max(...xs)
  for (const upper of [true, false]) {
    const curve = cp
      .filter((c) => c.upper === upper)
      .sort((p, q) => p.x - q.x)
      .map((c) => [px + 30 + ((c.x - xmin) / (xmax - xmin)) * (pw - 60), py + ph * 0.62 - Math.max(-1, Math.min(5.5, -c.cp)) * 28])
    s += `<path d="${pathD(curve)}" fill="none" stroke="${upper ? A : '#22d3ee'}" stroke-width="3" filter="url(#glow)"/>`
  }
  // physics-informed network diagram
  const layers = [3, 7, 7, 7, 3]
  const nx = 1800
  const ny = 120
  const lw = 120
  const nodes = layers.map((c, li) => Array.from({ length: c }, (_, i) => [nx + li * lw, ny + 40 + (i - (c - 1) / 2) * 38 + 120]))
  s += `<rect x="${nx - 60}" y="${ny}" width="${lw * 4 + 120}" height="320" rx="18" fill="url(#panel)" stroke="${A}" stroke-opacity="0.35" stroke-width="2"/>`
  for (let li = 0; li < nodes.length - 1; li++)
    for (const p of nodes[li])
      for (const q of nodes[li + 1])
        s += `<line x1="${p[0]}" y1="${n1(p[1])}" x2="${q[0]}" y2="${n1(q[1])}" stroke="${A}" stroke-opacity="${n1((0.06 + r() * 0.18) * 100) / 100}" stroke-width="1.5"/>`
  for (const layer of nodes) for (const p of layer) s += `<circle cx="${p[0]}" cy="${n1(p[1])}" r="8" fill="#0a0a0a" stroke="${A}" stroke-width="2.5"/>`
  s += hudCorners(A)
  return frame({ accent: A, seed, body: s, bg: ['#2a1d08', '#110b03', '#060402'] })
}

/* ── 5. IoT & edge AI: equipment, sensors, gateway, cloud ────────── */
function iotEdge({ seed = 5 } = {}) {
  const r = rng(seed)
  const A = '#a3e635'
  const B = '#34d399'
  let s = ''
  const floor = 1140
  s += `<rect x="0" y="${floor}" width="${W}" height="${H - floor}" fill="#030a08"/>`
  for (let x = -400; x < W + 400; x += 90) s += `<line x1="${W / 2 + (x - W / 2) * 0.35}" y1="${floor}" x2="${x}" y2="${H}" stroke="${B}" stroke-opacity="0.08" stroke-width="2"/>`
  s += `<line x1="0" y1="${floor}" x2="${W}" y2="${floor}" stroke="${B}" stroke-opacity="0.35" stroke-width="2"/>`
  // cloud tier
  const cloudY = 150
  const cloud = []
  for (let i = 0; i < 26; i++) cloud.push([620 + i * 46 + (r() - 0.5) * 20, cloudY + Math.sin(i * 0.7) * 40 + (r() - 0.5) * 30])
  for (let i = 0; i < cloud.length; i++)
    for (let j = i + 1; j < Math.min(cloud.length, i + 4); j++)
      s += `<line x1="${n1(cloud[i][0])}" y1="${n1(cloud[i][1])}" x2="${n1(cloud[j][0])}" y2="${n1(cloud[j][1])}" stroke="${B}" stroke-opacity="0.25" stroke-width="1.5"/>`
  for (const p of cloud) s += `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="6" fill="${B}" filter="url(#glow)"/>`
  s += `<ellipse cx="1200" cy="${cloudY}" rx="720" ry="130" fill="url(#halo)"/>`
  // gateway and its uplink beam
  const gw = [1200, 560]
  s += `<rect x="${gw[0] - 30}" y="${cloudY + 40}" width="60" height="${gw[1] - cloudY - 110}" fill="url(#beam)" transform="rotate(180 ${gw[0]} ${(cloudY + gw[1]) / 2 - 35})" opacity="0.8"/>`
  for (let k = 0; k < 6; k++) s += `<circle cx="${gw[0]}" cy="${n1(lerp(gw[1] - 90, cloudY + 50, k / 6))}" r="5" fill="#ecfccb" filter="url(#glow)"/>`
  // equipment
  const eq = []
  const steel = (x, y, w, h, rx = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#steel)" stroke="${B}" stroke-opacity="0.35" stroke-width="2"/>`
  // motor + pump skid
  s += steel(140, 1040, 700, 100, 6)
  s += steel(180, 880, 330, 160, 30)
  for (let k = 0; k < 9; k++) s += `<line x1="${210 + k * 32}" y1="892" x2="${210 + k * 32}" y2="1028" stroke="#000" stroke-opacity="0.35" stroke-width="6"/>`
  s += steel(510, 930, 70, 60, 8)
  s += `<circle cx="690" cy="960" r="110" fill="url(#steel)" stroke="${B}" stroke-opacity="0.4" stroke-width="2"/><circle cx="690" cy="960" r="40" fill="#0b1512" stroke="${B}" stroke-opacity="0.4"/>`
  s += steel(660, 700, 60, 160, 6)
  eq.push([330, 880], [690, 850], [560, 930])
  // tank
  s += `<path d="M960 1140V700a150 70 0 0 1 300 0V1140Z" fill="url(#steel)" stroke="${B}" stroke-opacity="0.35" stroke-width="2"/>`
  s += `<rect x="1225" y="760" width="16" height="330" rx="8" fill="#020806" stroke="${A}" stroke-opacity="0.5"/><rect x="1228" y="900" width="10" height="186" rx="5" fill="${A}" fill-opacity="0.7"/>`
  eq.push([1010, 760], [1110, 1000])
  // pipe rack
  s += `<path d="M720 720H960M1260 820H1500" stroke="#1f2d2a" stroke-width="34"/>`
  s += `<path d="M720 720H960M1260 820H1500" stroke="${B}" stroke-opacity="0.25" stroke-width="2"/>`
  for (const x of [800, 900, 1330, 1430]) s += `<rect x="${x}" y="${x < 1000 ? 696 : 796}" width="14" height="48" rx="3" fill="#2a3b37"/>`
  // compressor
  s += steel(1500, 760, 640, 380, 18)
  for (let k = 0; k < 7; k++) s += `<rect x="${1550}" y="${800 + k * 40}" width="300" height="18" rx="9" fill="#000" fill-opacity="0.35"/>`
  s += `<circle cx="2010" cy="950" r="110" fill="#06100d" stroke="${B}" stroke-opacity="0.4" stroke-width="3"/>`
  for (let k = 0; k < 6; k++) {
    const t = (k / 6) * Math.PI * 2
    s += `<path d="M2010 950L${n1(2010 + Math.cos(t) * 95)} ${n1(950 + Math.sin(t) * 95)}" stroke="${B}" stroke-opacity="0.35" stroke-width="10" stroke-linecap="round"/>`
  }
  eq.push([1700, 760], [2010, 840], [1880, 1060], [1520, 990])
  // sensor → gateway links with packets
  for (const [x, y] of eq) {
    const midY = Math.min(y, gw[1]) - 120 - r() * 80
    const d = `M${x} ${y}C${x} ${midY} ${gw[0]} ${midY} ${gw[0]} ${gw[1] + 70}`
    s += `<path d="${d}" fill="none" stroke="${A}" stroke-opacity="0.45" stroke-width="2.5" stroke-dasharray="8 10"/>`
    for (let k = 1; k <= 2; k++) {
      const t = 0.2 + r() * 0.6
      const bx = (1 - t) ** 3 * x + 3 * (1 - t) ** 2 * t * x + 3 * (1 - t) * t * t * gw[0] + t ** 3 * gw[0]
      const by = (1 - t) ** 3 * y + 3 * (1 - t) ** 2 * t * midY + 3 * (1 - t) * t * t * midY + t ** 3 * (gw[1] + 70)
      s += `<circle cx="${n1(bx)}" cy="${n1(by)}" r="${k === 1 ? 7 : 5}" fill="#ecfccb" filter="url(#glow)"/>`
    }
    s += `<circle cx="${x}" cy="${y}" r="36" fill="none" stroke="${A}" stroke-opacity="0.25" stroke-width="2"/><circle cx="${x}" cy="${y}" r="22" fill="none" stroke="${A}" stroke-opacity="0.45" stroke-width="2"/>`
    const hx = [0, 1, 2, 3, 4, 5].map((i) => [x + Math.cos((i * Math.PI) / 3) * 12, y + Math.sin((i * Math.PI) / 3) * 12])
    s += `<polygon points="${pts(hx)}" fill="${A}" filter="url(#glow)"/>`
  }
  // edge gateway device
  s += `<circle cx="${gw[0]}" cy="${gw[1]}" r="230" fill="url(#halo)"/>`
  s += `<rect x="${gw[0] - 150}" y="${gw[1] - 90}" width="300" height="180" rx="20" fill="url(#steel)" stroke="${A}" stroke-width="3" filter="url(#glow)"/>`
  for (let k = 0; k < 10; k++) s += `<rect x="${gw[0] - 135 + k * 27}" y="${gw[1] - 120}" width="14" height="36" rx="3" fill="#2a3b37"/>`
  s += `<rect x="${gw[0] - 45}" y="${gw[1] - 45}" width="90" height="90" rx="8" fill="#020806" stroke="${A}" stroke-width="2"/>`
  for (let k = 0; k < 5; k++) {
    s += `<rect x="${gw[0] - 38 + k * 17}" y="${gw[1] - 58}" width="6" height="12" fill="${A}" fill-opacity="0.7"/><rect x="${gw[0] - 38 + k * 17}" y="${gw[1] + 46}" width="6" height="12" fill="${A}" fill-opacity="0.7"/>`
  }
  s += `<rect x="${gw[0] - 22}" y="${gw[1] - 22}" width="44" height="44" rx="4" fill="${A}" fill-opacity="0.85" filter="url(#bigglow)"/>`
  for (let k = 0; k < 4; k++) s += `<circle cx="${gw[0] + 85 + (k % 2) * 22}" cy="${gw[1] + 40 + Math.floor(k / 2) * 20}" r="5" fill="${k === 3 ? '#fbbf24' : A}" filter="url(#glow)"/>`
  s += hudPanel(110, 330, 430, 180, A, r, 'line')
  s += hudPanel(110, 540, 430, 180, '#f87171', r, 'line', true)
  s += hudPanel(1860, 330, 430, 180, B, r, 'bars')
  s += hudCorners(A)
  return frame({ accent: A, seed, body: s, bg: ['#142a0c', '#081205', '#030702'] })
}

/* ── 6. Robotics: warehouse map, A* plan, LiDAR scan ─────────────── */
function robotics({ seed = 6 } = {}) {
  const r = rng(seed)
  const A = '#38bdf8'
  const NX = 40
  const NY = 26
  const C = 34
  const I = (x, y, z = 0) => [1010 + (x - y) * 0.866 * C, 150 + (x + y) * 0.5 * C - z]
  const occ = Array.from({ length: NX }, () => new Array(NY).fill(0))
  const boxes = []
  for (const ry of [4, 9, 14, 19]) {
    for (const [x0, x1] of [[5, 13], [17, 23], [26, 34]]) {
      for (let x = x0; x <= x1; x++) for (let y = ry; y < ry + 2; y++) occ[x][y] = 1
      boxes.push({ x: x0, y: ry, w: x1 - x0 + 1, d: 2, h: 72 })
    }
  }
  for (let k = 0; k < 10; k++) {
    const x = 1 + Math.floor(r() * (NX - 2))
    const y = 1 + Math.floor(r() * (NY - 2))
    if ([2, 3, 7, 8, 12, 13, 17, 18, 22, 23, 24].includes(y) || occ[x][y]) continue
    occ[x][y] = 1
    boxes.push({ x, y, w: 1, d: 1, h: 28 })
  }
  // inflated costmap for planning
  const inflate = (x, y) => {
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++) {
        const u = x + dx
        const v = y + dy
        if (u >= 0 && v >= 0 && u < NX && v < NY && occ[u][v]) return true
      }
    return false
  }
  const astar = (sx, sy, gx, gy) => {
    const key = (x, y) => y * NX + x
    const g = new Map([[key(sx, sy), 0]])
    const came = new Map()
    const open = [[sx, sy]]
    const closed = new Set()
    const hfn = (x, y) => Math.hypot(x - gx, y - gy)
    while (open.length) {
      open.sort((p, q) => g.get(key(p[0], p[1])) + hfn(p[0], p[1]) - (g.get(key(q[0], q[1])) + hfn(q[0], q[1])))
      const [x, y] = open.shift()
      const k = key(x, y)
      if (closed.has(k)) continue
      closed.add(k)
      if (x === gx && y === gy) break
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const u = x + dx
        const v = y + dy
        if (u < 0 || v < 0 || u >= NX || v >= NY || inflate(u, v)) continue
        if (dx && dy && (inflate(x + dx, y) || inflate(x, y + dy))) continue
        const ng = g.get(k) + Math.hypot(dx, dy)
        if (ng < (g.get(key(u, v)) ?? Infinity)) {
          g.set(key(u, v), ng)
          came.set(key(u, v), [x, y])
          open.push([u, v])
        }
      }
    }
    const pathCells = [[gx, gy]]
    let cur = [gx, gy]
    while (came.has(key(cur[0], cur[1]))) {
      cur = came.get(key(cur[0], cur[1]))
      pathCells.unshift(cur)
    }
    return { path: pathCells, closed: [...closed].map((k) => [k % NX, Math.floor(k / NX)]) }
  }
  const chaikin = (p, it = 3) => {
    for (let n = 0; n < it; n++) {
      const q = [p[0]]
      for (let i = 0; i < p.length - 1; i++) {
        q.push([0.75 * p[i][0] + 0.25 * p[i + 1][0], 0.75 * p[i][1] + 0.25 * p[i + 1][1]])
        q.push([0.25 * p[i][0] + 0.75 * p[i + 1][0], 0.25 * p[i][1] + 0.75 * p[i + 1][1]])
      }
      q.push(p[p.length - 1])
      p = q
    }
    return p
  }
  let s = ''
  // floor cells with costmap shading
  for (let x = 0; x < NX; x++)
    for (let y = 0; y < NY; y++) {
      if (occ[x][y]) continue
      const near = inflate(x, y)
      s += `<polygon points="${pts([I(x, y), I(x + 1, y), I(x + 1, y + 1), I(x, y + 1)])}" fill="${near ? '#0ea5e9' : '#0b1d26'}" fill-opacity="${near ? 0.12 : 0.55}" stroke="${A}" stroke-opacity="0.08" stroke-width="1"/>`
    }
  s += `<polygon points="${pts([I(0, 0), I(NX, 0), I(NX, NY), I(0, NY)])}" fill="none" stroke="${A}" stroke-opacity="0.45" stroke-width="2"/>`
  const plan = astar(2, 23, 37, 2)
  for (const [x, y] of plan.closed) {
    const [px, py] = I(x + 0.5, y + 0.5)
    s += `<circle cx="${n1(px)}" cy="${n1(py)}" r="2.5" fill="${A}" fill-opacity="0.3"/>`
  }
  const smooth = chaikin(plan.path.map(([x, y]) => [x + 0.5, y + 0.5]))
  s += `<path d="${pathD(smooth.map(([x, y]) => I(x, y)))}" fill="none" stroke="${A}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" filter="url(#bigglow)"/>`
  // second robot's plan
  const plan2 = astar(36, 24, 3, 1)
  const smooth2 = chaikin(plan2.path.map(([x, y]) => [x + 0.5, y + 0.5]))
  s += `<path d="${pathD(smooth2.map(([x, y]) => I(x, y)))}" fill="none" stroke="#fbbf24" stroke-opacity="0.85" stroke-width="5" stroke-dasharray="14 12" stroke-linecap="round" filter="url(#glow)"/>`
  // LiDAR scan from robot 1
  const rp = smooth[Math.floor(smooth.length * 0.12)]
  const hits = []
  for (let k = 0; k < 220; k++) {
    const t = (k / 220) * Math.PI * 2
    let d = 0
    let hit = false
    while (d < 11) {
      d += 0.05
      const x = rp[0] + Math.cos(t) * d
      const y = rp[1] + Math.sin(t) * d
      const cxl = Math.floor(x)
      const cyl = Math.floor(y)
      if (cxl < 0 || cyl < 0 || cxl >= NX || cyl >= NY || occ[cxl][cyl]) {
        hit = true
        break
      }
    }
    hits.push({ p: [rp[0] + Math.cos(t) * d, rp[1] + Math.sin(t) * d], hit })
  }
  s += `<polygon points="${pts(hits.map((h) => I(h.p[0], h.p[1])))}" fill="${A}" fill-opacity="0.08" stroke="none"/>`
  for (let k = 0; k < hits.length; k += 3) {
    const [x0, y0] = I(rp[0], rp[1])
    const [x1, y1] = I(hits[k].p[0], hits[k].p[1])
    s += `<line x1="${n1(x0)}" y1="${n1(y0)}" x2="${n1(x1)}" y2="${n1(y1)}" stroke="${A}" stroke-opacity="0.16" stroke-width="1.2"/>`
  }
  for (const h of hits) {
    if (!h.hit) continue
    const [x, y] = I(h.p[0], h.p[1], 10)
    s += `<circle cx="${n1(x)}" cy="${n1(y)}" r="3.5" fill="#e0f2fe" filter="url(#glow)"/>`
  }
  // goal marker
  const [gx, gy] = I(37.5, 2.5)
  for (const rr of [60, 40, 20]) s += `<ellipse cx="${n1(gx)}" cy="${n1(gy)}" rx="${rr}" ry="${rr / 2}" fill="none" stroke="${A}" stroke-opacity="${n1(1 - rr / 80)}" stroke-width="3"/>`
  s += `<rect x="${n1(gx - 3)}" y="${n1(gy - 160)}" width="6" height="160" fill="url(#beam)" transform="rotate(180 ${n1(gx)} ${n1(gy - 80)})"/>`
  // racks and pallets (back to front)
  const isoBox = (b, col) => {
    const { x, y, w, d, h } = b
    return `<polygon points="${pts([I(x + w, y, 0), I(x + w, y + d, 0), I(x + w, y + d, h), I(x + w, y, h)])}" fill="#0a161c" stroke="${col}" stroke-opacity="0.5" stroke-width="1.5"/>
      <polygon points="${pts([I(x, y + d, 0), I(x + w, y + d, 0), I(x + w, y + d, h), I(x, y + d, h)])}" fill="#0e1f27" stroke="${col}" stroke-opacity="0.5" stroke-width="1.5"/>
      ${h > 40 ? [0.33, 0.66].map((f) => `<path d="${pathD([I(x, y + d, h * f), I(x + w, y + d, h * f)])}" stroke="${col}" stroke-opacity="0.35" stroke-width="1.5"/>`).join('') : ''}
      <polygon points="${pts([I(x, y, h), I(x + w, y, h), I(x + w, y + d, h), I(x, y + d, h)])}" fill="#16303b" stroke="${col}" stroke-opacity="0.8" stroke-width="2"/>`
  }
  const robot = ([x, y], col) => {
    const b = { x: x - 0.45, y: y - 0.45, w: 0.9, d: 0.9, h: 22 }
    const [tx, ty] = I(x, y, 24)
    return `${isoBox(b, col)}<ellipse cx="${n1(tx)}" cy="${n1(ty)}" rx="13" ry="6.5" fill="${col}" filter="url(#bigglow)"/>`
  }
  const items = boxes.map((b) => ({ k: b.x + b.y + b.w + b.d, svg: isoBox(b, A) }))
  items.push({ k: rp[0] + rp[1] + 1, svg: robot(rp, A) })
  const r2 = smooth2[Math.floor(smooth2.length * 0.22)]
  items.push({ k: r2[0] + r2[1] + 1, svg: robot(r2, '#fbbf24') })
  items.sort((p, q) => p.k - q.k)
  s += items.map((i) => i.svg).join('')
  s += hudPanel(110, 1000, 420, 180, A, r, 'bars')
  s += hudPanel(1880, 1000, 420, 180, '#fbbf24', r, 'line')
  s += hudCorners(A)
  return frame({ accent: A, seed, body: s, bg: ['#0a2233', '#041019', '#02060a'] })
}

/* ── output ──────────────────────────────────────────────────────── */
const SERVICES = [
  { slug: 'computer-vision-visual-intelligence', fn: computerVision, focal: 0.6 },
  { slug: 'digital-twins-simulation-engineering', fn: digitalTwin, focal: 0.52 },
  { slug: 'advanced-nlp-multimodal-ai', fn: multimodal, focal: 0.47 },
  { slug: 'scientific-ai-computational-engineering', fn: scientific, focal: 0.48 },
  { slug: 'iot-edge-ai-intelligent-sensor-systems', fn: iotEdge, focal: 0.5 },
  { slug: 'intelligent-robotics-autonomous-systems', fn: robotics, focal: 0.5 },
]

/** Blog covers: [file, svg factory, zoom, focal x, focal y]. */
const COVERS = [
  ['computer-vision-industrial-quality-inspection', () => computerVision({ seed: 11 }), 1.35, 0.58, 0.45],
  ['object-detection-vs-image-segmentation', 'split', 1, 0.5, 0.5],
  ['digital-twins-simulate-optimize-operations', () => digitalTwin({ seed: 21 }), 1.3, 0.52, 0.5],
  ['digital-twin-vs-simulation', () => digitalTwin({ seed: 22 }), 1.6, 0.42, 0.42],
  ['multimodal-ai-enterprise-applications', () => multimodal({ seed: 31 }), 1.4, 0.3, 0.5],
  ['domain-specific-ai-retrieval-augmented-generation', () => multimodal({ seed: 32 }), 1.5, 0.72, 0.5],
  ['physics-informed-neural-networks', () => scientific({ seed: 41, alphaDeg: 5 }), 1.25, 0.55, 0.42],
  ['scientific-machine-learning-computational-engineering', () => scientific({ seed: 42, alphaDeg: 11 }), 1.55, 0.45, 0.55],
  ['edge-ai-vs-cloud-ai-industrial', () => iotEdge({ seed: 51 }), 1.35, 0.5, 0.38],
  ['intelligent-sensor-networks-predictive-maintenance', () => iotEdge({ seed: 52 }), 1.5, 0.62, 0.62],
  ['reinforcement-learning-autonomous-robotics', () => robotics({ seed: 61 }), 1.5, 0.5, 0.55],
  ['path-planning-autonomous-navigation', () => robotics({ seed: 62 }), 1.25, 0.5, 0.5],
]

const render = (svg) => sharp(Buffer.from(svg), { density: 72 }).png().toBuffer()

/** Crop a zoomed window around a focal point. */
async function zoomCrop(png, zoom, fx, fy) {
  const w = Math.round(W / zoom)
  const h = Math.round(H / zoom)
  const left = Math.max(0, Math.min(W - w, Math.round(W * fx - w / 2)))
  const top = Math.max(0, Math.min(H - h, Math.round(H * fy - h / 2)))
  return sharp(png).extract({ left, top, width: w, height: h }).toBuffer()
}


async function main() {
  await fs.mkdir(path.join(ROOT, 'deep-tech'), { recursive: true })
  await fs.mkdir(path.join(ROOT, 'og'), { recursive: true })
  await fs.mkdir(path.join(ROOT, 'blog'), { recursive: true })
  const heroes = []
  for (const { slug, fn } of SERVICES) {
    const png = await render(fn())
    heroes.push(png)
    await sharp(png).resize(1600, 900).webp({ quality: 78 }).toFile(path.join(ROOT, 'deep-tech', `${slug}.webp`))
    await sharp(png).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(ROOT, 'og', `deep-tech-${slug}.jpg`))
    console.log('✓', slug)
  }
  // hub mosaic (3 × 2)
  const tw = 528
  const th = 297
  const gap = 8
  const tiles = await Promise.all(heroes.map((p) => sharp(p).resize(tw, th).png().toBuffer()))
  const mosaic = await sharp({ create: { width: tw * 3 + gap * 4, height: th * 2 + gap * 3, channels: 3, background: '#020806' } })
    .composite(tiles.map((input, i) => ({ input, left: gap + (i % 3) * (tw + gap), top: gap + Math.floor(i / 3) * (th + gap) })))
    .png()
    .toBuffer()
  await sharp(mosaic).resize(1600, 900, { fit: 'cover' }).webp({ quality: 80 }).toFile(path.join(ROOT, 'deep-tech', 'deep-tech-overview.webp'))
  await sharp(mosaic).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(ROOT, 'og', 'deep-tech.jpg'))
  console.log('✓ hub mosaic')
  // blog covers
  for (const [file, make, zoom, fx, fy] of COVERS) {
    let png
    if (make === 'split') {
      const boxes = await render(computerVision({ seed: 12, mode: 'boxes' }))
      const masks = await render(computerVision({ seed: 12, mode: 'masks' }))
      const right = await sharp(masks).extract({ left: W / 2, top: 0, width: W / 2, height: H }).toBuffer()
      const divider = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="12" height="${H}"><rect width="12" height="${H}" fill="#ecfeff"/></svg>`)
      png = await sharp(boxes)
        .composite([{ input: right, left: W / 2, top: 0 }, { input: divider, left: W / 2 - 6, top: 0 }])
        .png()
        .toBuffer()
    } else {
      png = await zoomCrop(await render(make()), zoom, fx, fy)
    }
    await sharp(png).resize(1600, 900, { fit: 'cover' }).webp({ quality: 78 }).toFile(path.join(ROOT, 'blog', `${file}.webp`))
    console.log('✓ blog', file)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
