// Renders hero and Open Graph images for industry pages that have no photo yet,
// in the same dark isometric style as the Deep Tech artwork. No text is drawn.
//
//   node scripts/generate-industry-art.mjs
//
// Outputs: public/Industry/<slug>.webp (1536×960) and public/og/industry-<slug>.jpg (1200×630)

import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public')
const W = 1536
const H = 960
const n = (v) => Math.round(v * 10) / 10

// Isometric projection
const S = 46
const C30 = Math.cos(Math.PI / 6)
const iso = (ox, oy, s = S) => (x, y, z = 0) => [n(ox + (x - y) * C30 * s), n(oy + (x + y) * 0.5 * s - z * s)]
const poly = (pts) => pts.map((p) => p.join(',')).join(' ')

function frame(body, accent = '#34d399') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="bg" cx="0.55" cy="0.35" r="0.9">
      <stop offset="0" stop-color="#0b2a22"/><stop offset="0.55" stop-color="#05140f"/><stop offset="1" stop-color="#020806"/>
    </radialGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.35"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${body}
  </svg>`
}

/** Iso floor grid. */
function floor(P, x0, x1, y0, y1, color = '#34d399', op = 0.12) {
  let s = ''
  for (let x = x0; x <= x1; x++) s += `<line x1="${P(x, y0)[0]}" y1="${P(x, y0)[1]}" x2="${P(x, y1)[0]}" y2="${P(x, y1)[1]}" stroke="${color}" stroke-opacity="${op}"/>`
  for (let y = y0; y <= y1; y++) s += `<line x1="${P(x0, y)[0]}" y1="${P(x0, y)[1]}" x2="${P(x1, y)[0]}" y2="${P(x1, y)[1]}" stroke="${color}" stroke-opacity="${op}"/>`
  return s
}

/** Solid iso box (x,y,z origin, w along x, d along y, h up). */
function box(P, x, y, z, w, d, h, { top = '#1e3a34', left = '#10251f', right = '#163029', stroke = '#34d399', sop = 0.6 } = {}) {
  const t = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)]
  const l = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)]
  const r = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)]
  const st = `stroke="${stroke}" stroke-opacity="${sop}" stroke-width="1.4" stroke-linejoin="round"`
  return `<polygon points="${poly(l)}" fill="${left}" ${st}/><polygon points="${poly(r)}" fill="${right}" ${st}/><polygon points="${poly(t)}" fill="${top}" ${st}/>`
}

const pipe = (P, pts, color, w = 7, dash = '') =>
  `<polyline points="${poly(pts.map(([x, y, z]) => P(x, y, z)))}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
  (dash ? `<polyline points="${poly(pts.map(([x, y, z]) => P(x, y, z)))}" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="${dash}" stroke-linecap="round"/>` : '')

const sensor = (P, x, y, z, c = '#34d399') => {
  const [a, b] = P(x, y, z)
  return `<circle cx="${a}" cy="${b}" r="26" fill="none" stroke="${c}" stroke-opacity="0.25"/><circle cx="${a}" cy="${b}" r="15" fill="none" stroke="${c}" stroke-opacity="0.5"/><circle cx="${a}" cy="${b}" r="6" fill="${c}"/>`
}

/** Fan disc on top of a box. */
const fan = (P, cx, cy, z, r = 0.55) => {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2
    return P(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z)
  })
  const blades = [0, 1, 2, 3].map((k) => {
    const a = (k / 4) * Math.PI * 2 + 0.4
    return `<line x1="${P(cx, cy, z)[0]}" y1="${P(cx, cy, z)[1]}" x2="${P(cx + Math.cos(a) * r * 0.9, cy + Math.sin(a) * r * 0.9, z)[0]}" y2="${P(cx + Math.cos(a) * r * 0.9, cy + Math.sin(a) * r * 0.9, z)[1]}" stroke="#34d399" stroke-opacity="0.7" stroke-width="2"/>`
  })
  return `<polygon points="${poly(pts)}" fill="#0b1f1a" stroke="#34d399" stroke-opacity="0.7" stroke-width="1.4"/>${blades.join('')}`
}

function industrialHvac() {
  const P = iso(W * 0.56, H * 0.3, 54)
  let b = `<ellipse cx="${W * 0.52}" cy="${H * 0.58}" rx="640" ry="330" fill="url(#glow)"/>`
  b += floor(P, -6, 9, -3, 10)
  // pipes behind equipment
  b += pipe(P, [[-4, 7.5, 0.6], [-4, 1.6, 0.6], [1, 1.6, 0.6], [1, 1.6, 2.6], [6.5, 1.6, 2.6], [6.5, 4, 2.6]], '#38bdf8', 8, '2 14')
  b += pipe(P, [[-4.6, 7.5, 1.2], [-4.6, 0.8, 1.2], [1.6, 0.8, 1.2], [1.6, 0.8, 3.2], [7.2, 0.8, 3.2], [7.2, 4, 3.2]], '#fb923c', 8, '2 14')
  // cooling tower (back right)
  b += box(P, 5.5, 4, 0, 2.6, 2.6, 2.4)
  b += fan(P, 6.8, 5.3, 2.4, 0.95)
  // AHU (long box, back left)
  b += box(P, -3, -2, 0, 5.2, 1.8, 1.6, { top: '#183530' })
  for (let i = 0; i < 4; i++) {
    const a = P(-2.4 + i * 1.2, -0.2, 0.35), c = P(-2.4 + i * 1.2 + 0.8, -0.2, 1.25)
    b += `<rect x="${Math.min(a[0], c[0])}" y="${c[1]}" width="${Math.abs(c[0] - a[0]) + 6}" height="${a[1] - c[1]}" fill="none" stroke="#34d399" stroke-opacity="0.35"/>`
  }
  // chillers
  b += box(P, -3.4, 3, 0, 3.2, 1.7, 1.5)
  b += fan(P, -2.6, 3.85, 1.5)
  b += fan(P, -1.2, 3.85, 1.5)
  b += box(P, -3.4, 5.4, 0, 3.2, 1.7, 1.5)
  b += fan(P, -2.6, 6.25, 1.5)
  b += fan(P, -1.2, 6.25, 1.5)
  // pumps
  b += box(P, 1.6, 4.2, 0, 0.9, 0.9, 0.8, { top: '#1f3b33' })
  b += box(P, 1.6, 5.6, 0, 0.9, 0.9, 0.8, { top: '#1f3b33' })
  // front pipes connecting chillers to pumps
  b += pipe(P, [[-0.2, 3.9, 0.7], [1.6, 3.9, 0.7], [1.6, 4.6, 0.7]], '#38bdf8', 7, '2 12')
  b += pipe(P, [[-0.2, 6.3, 0.7], [1.6, 6.3, 0.7], [1.6, 6, 0.7]], '#38bdf8', 7, '2 12')
  b += pipe(P, [[2.5, 4.6, 0.5], [5.5, 4.6, 0.5]], '#fb923c', 7, '2 12')
  // electrical panels
  b += box(P, 3.6, 7.4, 0, 0.6, 1.8, 2.2, { top: '#1a2d40', left: '#0f1c2b', right: '#132436', stroke: '#60a5fa', sop: 0.6 })
  // sensors
  b += sensor(P, -1.8, 3.8, 1.9) + sensor(P, -1.8, 6.2, 1.9) + sensor(P, 6.8, 5.3, 3.1) + sensor(P, 2, 4.6, 1.2) + sensor(P, -0.5, -1.1, 2.1)
  // data links up to a floating panel
  const panel = [W * 0.8, H * 0.12]
  for (const p of [P(-1.8, 3.8, 1.9), P(6.8, 5.3, 3.1), P(-0.5, -1.1, 2.1)]) {
    b += `<path d="M${p[0]} ${p[1]} Q ${(p[0] + panel[0]) / 2} ${Math.min(p[1], panel[1]) - 60} ${panel[0]} ${panel[1] + 40}" fill="none" stroke="#34d399" stroke-opacity="0.45" stroke-dasharray="3 9"/>`
  }
  b += `<rect x="${panel[0] - 120}" y="${panel[1] - 30}" width="240" height="140" rx="10" fill="#071712" stroke="#34d399" stroke-opacity="0.6"/>`
  b += `<polyline points="${Array.from({ length: 12 }, (_, i) => `${panel[0] - 100 + i * 18},${panel[1] + 70 - Math.sin(i * 0.9) * 18 - i * 2.2}`).join(' ')}" fill="none" stroke="#34d399" stroke-width="3"/>`
  b += [0, 1, 2].map((i) => `<rect x="${panel[0] - 100 + i * 70}" y="${panel[1] - 14}" width="54" height="8" rx="4" fill="#34d399" fill-opacity="${0.8 - i * 0.25}"/>`).join('')
  return frame(b)
}

function construction() {
  const P = iso(W * 0.5, H * 0.48)
  let b = `<ellipse cx="${W * 0.5}" cy="${H * 0.62}" rx="660" ry="320" fill="url(#glow)"/>`
  b += floor(P, -5, 10, -4, 9)
  const bx = [0, 1.6, 3.2, 4.8]
  const by = [0, 1.8, 3.6]
  const FH = 1.05
  const done = 4
  const levels = 6
  // planned envelope (dashed)
  const env = (z) => [P(0, 0, z), P(4.8, 0, z), P(4.8, 3.6, z), P(0, 3.6, z)]
  b += `<polygon points="${poly(env(levels * FH + 0.6))}" fill="none" stroke="#34d399" stroke-opacity="0.35" stroke-dasharray="6 8"/>`
  for (const [x, y] of [[0, 0], [4.8, 0], [4.8, 3.6], [0, 3.6]]) {
    const a = P(x, y, levels * FH), c = P(x, y, levels * FH + 0.6)
    b += `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#34d399" stroke-opacity="0.35" stroke-dasharray="6 8"/>`
  }
  // floors bottom-up: slab + columns
  for (let l = 0; l < levels; l++) {
    const z = l * FH
    if (l <= done) {
      const slab = [P(0, 0, z), P(4.8, 0, z), P(4.8, 3.6, z), P(0, 3.6, z)]
      b += `<polygon points="${poly(slab)}" fill="#34d399" fill-opacity="${l === done ? 0.05 : 0.1}" stroke="#34d399" stroke-opacity="0.7" stroke-width="1.5"/>`
      // facade panels on finished levels (front faces)
      if (l < done - 1) {
        for (let i = 0; i < 3; i++) {
          const q = [P(bx[i] + 0.15, 3.6, z + 0.15), P(bx[i + 1] - 0.15, 3.6, z + 0.15), P(bx[i + 1] - 0.15, 3.6, z + FH - 0.15), P(bx[i] + 0.15, 3.6, z + FH - 0.15)]
          b += `<polygon points="${poly(q)}" fill="#38bdf8" fill-opacity="0.12" stroke="#38bdf8" stroke-opacity="0.35"/>`
        }
        for (let j = 0; j < 2; j++) {
          const q = [P(4.8, by[j] + 0.15, z + 0.15), P(4.8, by[j + 1] - 0.15, z + 0.15), P(4.8, by[j + 1] - 0.15, z + FH - 0.15), P(4.8, by[j] + 0.15, z + FH - 0.15)]
          b += `<polygon points="${poly(q)}" fill="#38bdf8" fill-opacity="0.08" stroke="#38bdf8" stroke-opacity="0.3"/>`
        }
      }
    }
    if (l < done + 1) {
      for (const x of bx)
        for (const y of by) {
          const a = P(x, y, z), c = P(x, y, z + FH)
          b += `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#a7f3d0" stroke-opacity="0.85" stroke-width="2.2"/>`
        }
      // beams on top of this level
      for (const y of by) {
        const a = P(0, y, z + FH), c = P(4.8, y, z + FH)
        b += `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#a7f3d0" stroke-opacity="0.6" stroke-width="1.8"/>`
      }
      for (const x of bx) {
        const a = P(x, 0, z + FH), c = P(x, 3.6, z + FH)
        b += `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#a7f3d0" stroke-opacity="0.6" stroke-width="1.8"/>`
      }
    }
  }
  // highlighted element (issue flagged)
  const ia = P(3.2, 1.8, done * FH), ic = P(3.2, 1.8, (done + 1) * FH)
  b += `<line x1="${ia[0]}" y1="${ia[1]}" x2="${ic[0]}" y2="${ic[1]}" stroke="#f59e0b" stroke-width="5"/>`
  b += `<circle cx="${ic[0]}" cy="${ic[1]}" r="18" fill="none" stroke="#f59e0b" stroke-opacity="0.7"/><circle cx="${ic[0]}" cy="${ic[1]}" r="32" fill="none" stroke="#f59e0b" stroke-opacity="0.3"/>`
  // tower crane
  const mastX = -1.6
  const mastY = 5.2
  const mastH = 9.2
  for (let k = 0; k < mastH; k += 0.6) {
    const a = P(mastX, mastY, k), c = P(mastX, mastY, k + 0.6)
    b += `<line x1="${a[0] - 9}" y1="${a[1]}" x2="${c[0] + 9}" y2="${c[1]}" stroke="#fbbf24" stroke-opacity="0.5"/><line x1="${a[0] + 9}" y1="${a[1]}" x2="${c[0] - 9}" y2="${c[1]}" stroke="#fbbf24" stroke-opacity="0.5"/>`
  }
  const m0 = P(mastX, mastY, 0), m1 = P(mastX, mastY, mastH)
  b += `<line x1="${m0[0] - 9}" y1="${m0[1]}" x2="${m1[0] - 9}" y2="${m1[1]}" stroke="#fbbf24" stroke-width="2.5"/><line x1="${m0[0] + 9}" y1="${m0[1]}" x2="${m1[0] + 9}" y2="${m1[1]}" stroke="#fbbf24" stroke-width="2.5"/>`
  const jib0 = P(mastX - 2.4, mastY, mastH), jib1 = P(mastX + 7.5, mastY, mastH)
  b += `<line x1="${jib0[0]}" y1="${jib0[1]}" x2="${jib1[0]}" y2="${jib1[1]}" stroke="#fbbf24" stroke-width="5"/>`
  const top = P(mastX, mastY, mastH + 1.4)
  b += `<line x1="${top[0]}" y1="${top[1]}" x2="${jib1[0]}" y2="${jib1[1]}" stroke="#fbbf24" stroke-opacity="0.6" stroke-width="1.5"/><line x1="${top[0]}" y1="${top[1]}" x2="${jib0[0]}" y2="${jib0[1]}" stroke="#fbbf24" stroke-opacity="0.6" stroke-width="1.5"/><line x1="${m1[0]}" y1="${m1[1]}" x2="${top[0]}" y2="${top[1]}" stroke="#fbbf24" stroke-width="3"/>`
  b += box(P, mastX - 2.5, mastY - 0.4, mastH - 0.7, 0.8, 0.8, 0.7, { top: '#3f3420', left: '#2a2416', right: '#332b1a', stroke: '#fbbf24', sop: 0.7 })
  // hook carrying a beam
  const hookAt = P(mastX + 5.6, mastY, mastH), load = P(mastX + 5.6, mastY, 7.2)
  b += `<line x1="${hookAt[0]}" y1="${hookAt[1]}" x2="${load[0]}" y2="${load[1]}" stroke="#fde68a" stroke-width="1.5"/>`
  const lb0 = P(mastX + 4.9, mastY, 7.1), lb1 = P(mastX + 6.3, mastY, 7.1)
  b += `<line x1="${lb0[0]}" y1="${lb0[1]}" x2="${lb1[0]}" y2="${lb1[1]}" stroke="#a7f3d0" stroke-width="5"/>`
  // tablet-style progress panel
  const px = W * 0.8, py = H * 0.24
  b += `<rect x="${px - 120}" y="${py - 70}" width="240" height="150" rx="12" fill="#071712" stroke="#34d399" stroke-opacity="0.6"/>`
  b += [0, 1, 2, 3, 4].map((i) => `<rect x="${px - 96}" y="${py - 44 + i * 22}" width="${[150, 128, 96, 60, 30][i]}" height="10" rx="5" fill="${i < 3 ? '#34d399' : '#f59e0b'}" fill-opacity="${i < 3 ? 0.85 : 0.6}"/>`).join('')
  return frame(b)
}

function growingBusinesses() {
  const P = iso(W * 0.52, H * 0.4, 50)
  let b = `<ellipse cx="${W * 0.5}" cy="${H * 0.6}" rx="640" ry="320" fill="url(#glow)"/>`
  b += floor(P, -6, 9, -4, 9)
  // central system (hub)
  b += box(P, 1.2, 1.4, 0, 2, 2, 2.2, { top: '#1f4a3e' })
  const hub = P(2.2, 2.4, 2.2)
  b += `<circle cx="${hub[0]}" cy="${hub[1]}" r="40" fill="none" stroke="#34d399" stroke-opacity="0.35"/><circle cx="${hub[0]}" cy="${hub[1]}" r="70" fill="none" stroke="#34d399" stroke-opacity="0.15"/>`
  // storefront (left)
  b += box(P, -4.5, 3.8, 0, 2.4, 1.8, 1.6, { top: '#1e3a34' })
  const aw = [P(-4.5, 5.6, 1.6), P(-2.1, 5.6, 1.6), P(-2.1, 6.1, 1.2), P(-4.5, 6.1, 1.2)]
  b += `<polygon points="${poly(aw)}" fill="#34d399" fill-opacity="0.35" stroke="#34d399" stroke-opacity="0.8"/>`
  // warehouse / stock (right)
  b += box(P, 5.2, -1.6, 0, 2.6, 2.2, 1.8)
  for (let i = 0; i < 3; i++) b += box(P, 5.5 + i * 0.75, 1, 0, 0.6, 0.6, 0.6, { top: '#3a3320', left: '#2a2416', right: '#332b1a', stroke: '#fbbf24', sop: 0.6 })
  // office desk with laptop (front)
  b += box(P, 3.6, 5.2, 0, 2, 1.2, 0.8, { top: '#1b302b' })
  const ls = [P(4.1, 5.5, 0.8), P(5.1, 5.5, 0.8), P(5.1, 5.5, 1.6), P(4.1, 5.5, 1.6)]
  b += `<polygon points="${poly(ls)}" fill="#071712" stroke="#34d399" stroke-width="1.5"/>`
  // links to hub
  for (const p of [P(-3.3, 4.7, 1.6), P(6.5, -0.5, 1.8), P(4.6, 5.5, 1.6), P(6.2, 1.3, 0.6)]) {
    b += `<path d="M${p[0]} ${p[1]} Q ${(p[0] + hub[0]) / 2} ${Math.min(p[1], hub[1]) - 50} ${hub[0]} ${hub[1]}" fill="none" stroke="#34d399" stroke-opacity="0.55" stroke-dasharray="3 9" stroke-width="2"/>`
  }
  // floating phone (top left) and chat bubbles
  const ph = [W * 0.07, H * 0.5]
  b += `<rect x="${ph[0]}" y="${ph[1]}" width="120" height="210" rx="18" fill="#071712" stroke="#34d399" stroke-opacity="0.7"/>`
  b += [0, 1, 2, 3].map((i) => `<rect x="${ph[0] + 16}" y="${ph[1] + 30 + i * 36}" width="${[88, 70, 80, 50][i]}" height="22" rx="6" fill="#34d399" fill-opacity="${0.75 - i * 0.15}"/>`).join('')
  b += `<path d="M${ph[0] + 120} ${ph[1] + 100} Q ${ph[0] + 260} ${ph[1] + 60} ${hub[0]} ${hub[1] - 10}" fill="none" stroke="#34d399" stroke-opacity="0.45" stroke-dasharray="3 9" stroke-width="2"/>`
  const cb = [W * 0.76, H * 0.12]
  b += `<rect x="${cb[0]}" y="${cb[1]}" width="200" height="56" rx="14" fill="#0b2a22" stroke="#34d399" stroke-opacity="0.6"/><rect x="${cb[0] + 18}" y="${cb[1] + 18}" width="140" height="8" rx="4" fill="#a7f3d0" fill-opacity="0.7"/><rect x="${cb[0] + 18}" y="${cb[1] + 32}" width="90" height="8" rx="4" fill="#a7f3d0" fill-opacity="0.45"/>`
  b += `<rect x="${cb[0] + 50}" y="${cb[1] + 72}" width="170" height="48" rx="14" fill="#34d399" fill-opacity="0.85"/><rect x="${cb[0] + 68}" y="${cb[1] + 90}" width="110" height="8" rx="4" fill="#052e1f" fill-opacity="0.8"/>`
  return frame(b)
}

const SCENES = { 'industrial-hvac-mep': industrialHvac, construction, 'growing-businesses': growingBusinesses }

for (const [slug, make] of Object.entries(SCENES)) {
  const png = await sharp(Buffer.from(make())).png().toBuffer()
  await sharp(png).webp({ quality: 80 }).toFile(path.join(ROOT, 'Industry', `${slug}.webp`))
  await sharp(png).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(ROOT, 'og', `industry-${slug}.jpg`))
  console.log('✓', slug)
}
