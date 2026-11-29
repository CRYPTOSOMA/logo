// Hidden body: cryptosoma is Greek for "hidden body". A figure cut out of a 16 x 16 grid of
// bits, so the body is never drawn and only shows as the gap. The bits spell "hidden" in
// ASCII, over and over, one bit per square, row by row.
import { Resvg } from '@resvg/resvg-js'
import { writeFileSync } from 'fs'

const at = p => new URL(p, import.meta.url)
const { hypot, abs, min, sin, cos, PI } = Math
const n = v => +v.toFixed(1)
const WORD = 'hidden'
const bits = Array.from({ length: 256 }, (_, i) => WORD.charCodeAt((i >> 3) % WORD.length) >> 7 - (i & 7) & 1)
const N = 16, C = 60, PAD = 20, SQ = 46, RND = 7 // squares per row, pitch, margin, square size, corner radius
const G = 16                                    // clear gap between the figure and the bits
const KEEP = .25                                 // a cut square stays only if this much of it is left

// the figure: a head, a neck and shoulders that run out of the bottom of the frame
const HX = 500, HY = 318, HR = 136, NECK = 52, SH = 512, SW = 318, DROP = 230
const half = y => y < SH ? NECK : NECK + (SW - NECK) * sin(min(1, (y - SH) / DROP) * PI / 2) // half-width at height y
const body = (x, y) => hypot(x - HX, y - HY) < HR || y > HY && abs(x - HX) < half(y)
const near = (x, y) => body(x, y) || Array.from({ length: 12 }, (_, i) => i * PI / 6).some(a => body(x + G * cos(a), y + G * sin(a)))
const side = Array.from({ length: (1000 - HY) / 5 + 2 | 0 }, (_, i) => [half(HY + i * 5), HY + i * 5])
const figure = `<circle cx="${HX}" cy="${HY}" r="${HR}"/><path d="M${[...side.map(([w, y]) => [HX + w, y]), ...side.toReversed().map(([w, y]) => [HX - w, y])].map(p => p.map(n).join(' ')).join('L')}Z"/>`

// squares, each the colour of its bit. Squares the figure mostly covers are dropped,
// the rest are trimmed by the mask
const squares = bits.map((b, i) => {
  const x = PAD + (i % N) * C + (C - SQ) / 2, y = PAD + (i / N | 0) * C + (C - SQ) / 2
  const hit = Array.from({ length: 64 }, (_, j) => near(x + (j % 8 + .5) * SQ / 8, y + ((j >> 3) + .5) * SQ / 8)).filter(Boolean).length / 64
  return 1 - hit < KEEP ? '' : `<rect x="${n(x)}" y="${n(y)}" width="${SQ}" height="${SQ}" rx="${RND}" class="b${b}"/>`
}).join('')

const svg = ({ bg, on, off }) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
<defs><mask id="m"><rect width="1000" height="1000" fill="#fff"/><g fill="#000" stroke="#000" stroke-width="${2 * G}" stroke-linejoin="round">${figure}</g></mask></defs>
<style>.b1{fill:${on}}.b0{fill:${off}}</style>
${bg ? `<rect width="1000" height="1000" fill="${bg}"/>` : ''}
<g mask="url(#m)">${squares}</g>
</svg>`

const THEMES = {
  dark: { bg: '#111111', on: '#d6d6d6', off: '#4a4a4a' },
  light: { bg: '#f4f4f4', on: '#262626', off: '#b2b2b2' },
  transparent: { on: '#7c7c7c', off: '#bcbcbc' },
}
for (const [file, theme] of Object.entries(THEMES)) {
  const s = svg(theme)
  writeFileSync(at(file + '.svg'), s)
  writeFileSync(at(file + '.png'), new Resvg(s, { fitTo: { mode: 'width', value: 2048 } }).render().asPng())
}
