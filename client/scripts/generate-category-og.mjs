// Renders the 1200×630 social share images for the service category hubs
// (src/data/categories.ts) from the full-size slider photos in design/hero6/.
//
//   node scripts/generate-category-og.mjs
//
// Output: public/og/category-<slug>.jpg

import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const W = 1200
const H = 630
const PHOTO_W = Math.round((H * 4) / 5) // 4:5 photo at full height
const FONT = 'Segoe UI, Arial, Helvetica, sans-serif'

const CATEGORIES = [
  { slug: 'research-development', lines: ['Research &', 'Development'], sub: 'Feasibility · Prototypes · Production · Partnership' },
  { slug: 'ai-intelligence', lines: ['AI &', 'Intelligence'], sub: 'Process optimization · Decisions · AI CRM · AI agents' },
  { slug: 'hardware-iot', lines: ['Hardware &', 'IoT'], sub: 'IoT products · PCBs · Embedded systems · Firmware' },
  { slug: 'software-digital', lines: ['Software &', 'Digital'], sub: 'Complex software systems · iOS & Android apps' },
]

const esc = (t) => t.replace(/&/g, '&amp;')

function textSvg({ lines, sub }) {
  const x = 72
  const title = lines
    .map((l, i) => `<text x="${x}" y="${250 + i * 92}" font-family="${FONT}" font-size="84" font-weight="800" fill="${i ? '#059669' : '#1c1917'}">${esc(l)}</text>`)
    .join('')
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="#ffffff"/>
    <circle cx="${W - PHOTO_W / 2}" cy="${H / 2}" r="360" fill="#ecfdf5"/>
    <rect x="${x}" y="118" width="56" height="4" fill="#059669"/>
    <text x="${x}" y="160" font-family="${FONT}" font-size="22" font-weight="700" letter-spacing="5" fill="#047857">LUSHWARE SERVICES</text>
    ${title}
    <text x="${x}" y="${250 + lines.length * 92 + 20}" font-family="${FONT}" font-size="24" fill="#57534e">${esc(sub)}</text>
  </svg>`)
}

for (const c of CATEGORIES) {
  // Fade the photo's left edge into the white panel (the photos have a light grey table at the bottom).
  const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${PHOTO_W}" height="${H}">
    <defs><linearGradient id="f"><stop offset="0" stop-color="#fff"/><stop offset="0.18" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <rect width="${PHOTO_W}" height="${H}" fill="url(#f)"/></svg>`)
  const photo = await sharp(path.join(ROOT, 'design', 'hero6', `${c.slug}.jpg`))
    .resize(PHOTO_W, H, { fit: 'cover' })
    .composite([{ input: fade }])
    .png()
    .toBuffer()
  await sharp(textSvg(c))
    .composite([{ input: photo, left: W - PHOTO_W, top: 0, blend: 'multiply' }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(ROOT, 'public', 'og', `category-${c.slug}.jpg`))
  console.log('✓ og', c.slug)
}
