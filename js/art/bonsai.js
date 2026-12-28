// Bonsaï de cerisier et emblèmes de « Mon chemin » (choisis sur maquettes le 28/12/2026). Tout est dessiné ici, sans image.
// Il grandit avec le rang, se remplit entre deux rangs, et garde toujours la même forme pour les mêmes données.
// Les quatre domaines nourrissent chacun leurs branches. Il ne fane jamais ; les fleurs suivent la vraie saison (mars à mai).
import { seeded } from '../core/dates.js';

const f = (v) => String(Math.round(v * 10) / 10);
const WOOD = ['#7A4A35', '#52301F']; const LEAF = ['#33503F', '#4F7355', '#7C9C6B']; const POT = ['#3F6F72', '#2C5256', '#6E9C99'];
const clamp = (v) => Math.max(0, Math.min(1, v || 0));

// Tronc : [x, y, épaisseur], du pied à la cime. Branches : [départ, feuillage, largeur, hauteur, domaine]
const TREE = {
  2: { pot: 70, trunk: [[100, 162, 10], [94, 146, 8], [101, 126, 6], [108, 108, 4], [104, 92, 2.4]],
    pads: [[[99, 130], [78, 120], 36, 17, 'move'], [[106, 112], [126, 106], 36, 17, 'eat'], [[104, 94], [102, 88], 42, 22, 'rest']] },
  3: { pot: 80, trunk: [[98, 163, 15], [90, 144, 12], [99, 122, 9.4], [111, 103, 7], [106, 80, 4], [100, 68, 2]],
    pads: [[[95, 130], [66, 122], 44, 19, 'move'], [[109, 108], [138, 107], 44, 19, 'eat'], [[107, 88], [80, 88], 40, 19, 'care'], [[101, 70], [108, 66], 54, 25, 'rest']] },
  4: { pot: 92, trunk: [[97, 163, 21], [86, 143, 16], [97, 119, 12.5], [113, 99, 9], [108, 76, 5.6], [98, 58, 2.6]],
    pads: [[[93, 128], [54, 120], 50, 21, 'move'], [[110, 104], [150, 109], 50, 21, 'eat'], [[111, 88], [76, 86], 48, 21, 'care'], [[108, 78], [136, 76], 46, 20, 'move'], [[98, 60], [104, 50], 64, 29, 'rest']] },
  5: { pot: 104, trunk: [[96, 163, 28], [83, 142, 20], [95, 116, 15.6], [115, 95, 11], [110, 70, 7], [97, 48, 3]],
    pads: [[[90, 128], [44, 122], 54, 22, 'move'], [[110, 102], [160, 113], 52, 21, 'eat'], [[113, 90], [64, 90], 56, 23, 'care'], [[112, 80], [150, 79], 52, 22, 'eat'], [[106, 62], [76, 58], 50, 23, 'care'], [[97, 50], [110, 38], 68, 31, 'rest']] },
};

// Feuillages à dessiner : ils s'étoffent entre deux rangs, et un peu plus du côté des domaines les plus nourris
export function pads({ rank, progress = 0, share = {} }) {
  const step = Math.floor(clamp(progress) * 5) / 5;
  return (TREE[rank]?.pads || []).map(([from, at, w, h, fam]) => { const k = 0.93 + 0.05 * step + 0.04 * clamp(share[fam]); return { from, at, w: w * k, h: h * k, fam }; });
}

function spline(ps, n = 10) {
  const P = [ps[0], ...ps, ps[ps.length - 1]]; const out = [];
  for (let i = 1; i < P.length - 2; i++) for (let k = 0; k < n; k++) { const t = k / n; const [a, b, c, d] = P.slice(i - 1, i + 3); out.push(b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); }
  return [...out, ps[ps.length - 1]];
}
const poly = (ps) => `M${ps.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;
// Bois : une forme pleine, puis son côté à l'ombre
function wood(ps, [base, dark] = WOOD) {
  const s = spline(ps); const L = []; const R = [];
  s.forEach((p, i) => { const q = s[Math.max(0, i - 1)]; const r = s[Math.min(s.length - 1, i + 1)]; const l = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1; const nx = (-(r[1] - q[1]) / l) * p[2] / 2; const ny = ((r[0] - q[0]) / l) * p[2] / 2; L.push([p[0] + nx, p[1] + ny]); R.push([p[0] - nx, p[1] - ny]); });
  const mid = L.map(([x, y], i) => [x * 0.42 + R[i][0] * 0.58, y * 0.42 + R[i][1] * 0.58]); const right = L[0][0] > R[0][0] ? L : R;
  return `<path d="${poly([...L, ...R.reverse()])}" fill="${base}"/><path d="${poly([...(right === L ? L : [...R].reverse()), ...mid.reverse()])}" fill="${dark}"/>`;
}
// Feuillage : trois tons, dessous plat, lumière en haut à gauche
function cloud([cx, cy], w, h, seed) {
  const r = seeded(seed); const n = Math.max(5, Math.round(w / 8.5)); const m = Math.max(2, Math.floor(n / 2)); const b = [];
  for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * 2 - 1; const a = Math.sqrt(Math.max(0, 1 - t * t)); b.push([cx + t * w * 0.42, cy - a * h * 0.26 + (r() - 0.5) * h * 0.1, h * (0.3 + 0.2 * a) * (0.9 + r() * 0.25)]); }
  for (let i = 0; i < m; i++) { const t = ((i + 0.5) / m) * 2 - 1; b.push([cx + t * w * 0.24, cy - h * 0.36 + Math.abs(t) * h * 0.12, h * (0.26 + r() * 0.08)]); }
  const tone = (c, dx, dy, k) => `<g fill="${c}">${b.map(([x, y, R]) => `<ellipse cx="${f(x + dx * R)}" cy="${f(y + dy * R)}" rx="${f(R * k * 1.22)}" ry="${f(R * k)}"/>`).join('')}</g>`;
  return { svg: tone(LEAF[0], 0, 0.22, 1) + tone(LEAF[1], -0.06, -0.06, 0.88) + tone(LEAF[2], -0.26, -0.34, 0.5), b };
}
function flowers(blobs, n) {
  const r = seeded('fleurs'); let s = '';
  for (let i = 0; i < n; i++) { const [x, y, R] = blobs[Math.floor(r() * blobs.length)]; const a = r() * 6.28; const d = R * (0.1 + r() * 0.8);
    s += `<g transform="translate(${f(x + Math.cos(a) * d * 1.1)} ${f(y + Math.sin(a) * d * 0.8)}) rotate(${f(r() * 72)}) scale(${f(2.1 + r() * 0.9)})">${[0, 1, 2, 3, 4].map((k) => `<circle cx="${(0.72 * Math.cos(k * 1.2566)).toFixed(2)}" cy="${(0.72 * Math.sin(k * 1.2566)).toFixed(2)}" r=".55" fill="${k % 2 ? '#F8C9BC' : '#FFF1E8'}"/>`).join('')}<circle r=".34" fill="#D8472A"/></g>`; }
  return `<g class="bz-f">${s}</g>`;
}
const leaf = (x, y, l, a) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${a})"><path d="M0 0C${f(l * 0.25)} ${f(-l * 0.42)} ${f(l * 0.75)} ${f(-l * 0.36)} ${f(l)} 0 ${f(l * 0.72)} ${f(l * 0.3)} ${f(l * 0.25)} ${f(l * 0.3)} 0 0Z" fill="${LEAF[2]}"/><path d="M0 0C${f(l * 0.25)} ${f(l * 0.3)} ${f(l * 0.72)} ${f(l * 0.3)} ${f(l)} 0Z" fill="${LEAF[1]}"/></g>`;
function pot(w, moss) {
  const a = 100 - w / 2; const b = 100 + w / 2; const [c1, c2, c3] = POT;
  return `<ellipse cx="103" cy="189" rx="${f(w * 0.62)}" ry="4.500" fill="#3A1A1C" opacity=".16"/><path d="M${f(a + 6)} 184h9v5h-9zM${f(b - 15)} 184h9v5h-9z" fill="${c2}"/>
    <path d="M${f(a + 1)} 167H${f(b - 1)}L${f(b - 7)} 186Q100 188 ${f(a + 7)} 186Z" fill="${c1}"/><path d="M${f(100 + w * 0.16)} 167H${f(b - 1)}L${f(b - 7)} 186Q${f(100 + w * 0.3)} 187 ${f(100 + w * 0.1)} 187Z" fill="${c2}"/>
    <rect x="${f(a - 3)}" y="162" width="${f(w + 6)}" height="6" rx="2.600" fill="${c1}"/><rect x="${f(a - 1)}" y="162.600" width="${f(w * 0.55)}" height="1.800" rx=".9" fill="${c3}"/>
    <path d="M${f(a + 4)} 163Q${f(100 - w * 0.2)} ${moss ? 156 : 159} 100 ${moss ? 157 : 159}T${f(b - 4)} 163Z" fill="${moss ? '#6F8A55' : '#5C3A2C'}"/>${moss ? `<path d="M${f(a + 8)} 162Q${f(100 - w * 0.22)} 156 ${f(100 - w * 0.02)} 157.600Q${f(100 - w * 0.2)} 160 ${f(a + 8)} 162Z" fill="#8FA96E"/>` : ''}`;
}
const SPROUT = [[101, 142, 21, -38], [100.5, 143, 18, -140], [101, 141, 11, -86]];
const YOUNG = [[98, 140, 19, -28], [97, 136, 17, -160], [99, 106, 17, -82], [101, 126, 20, -22], [101, 122, 18, -150], [100, 113, 18, -38], [100, 111, 17, -137]];

export function bonsai({ rank = 0, progress = 0, share = {}, month = new Date().getMonth() + 1, cls = '' } = {}) {
  let s; const p = clamp(progress);
  if (rank === 0) s = pot(56) + wood([[100, 160, 3.2], [99, 150, 2.8], [101, 141, 2.2]], ['#6E8B58', LEAF[1]]) + SPROUT.slice(0, p >= 0.5 ? 3 : 2).map((l) => leaf(...l)).join('');
  else if (rank === 1) s = pot(62) + wood([[100, 161, 5], [96, 143, 4], [102, 124, 3.2], [99, 106, 2]]) + YOUNG.slice(0, 3 + Math.min(4, Math.floor(p * 5))).map((l) => leaf(...l)).join('');
  else {
    const { trunk, pot: w } = TREE[rank]; const [x, y, e] = trunk[0]; const list = pads({ rank, progress, share }); const clouds = list.map((q, i) => cloud(q.at, q.w, q.h, `b${rank}${i}`));
    const root = rank < 4 ? '' : `<path d="M${f(x - e * 0.9)} ${y}C${f(x - e * 0.55)} 158 ${f(x - e * 0.5)} 155 ${f(x - e * 0.3)} 148H${f(x + e * 0.1)}V${y}Z" fill="${WOOD[0]}"/><path d="M${f(x)} 150H${f(x + e * 0.35)}C${f(x + e * 0.5)} 156 ${f(x + e * 0.7)} 159 ${f(x + e * 1.1)} ${y}H${f(x)}Z" fill="${WOOD[1]}"/>`;
    s = list.map(({ from: [ax, ay], at: [px, py], w: pw }) => wood([[ax, ay, Math.max(2, pw * 0.09)], [(ax + px) / 2, (ay + py) / 2 + 4, pw * 0.06], [px, py, 1.6]])).join('') + root + wood(trunk) + pot(w, rank > 3) + clouds.map((c) => c.svg).join('')
      + (month >= 3 && month <= 5 ? flowers(clouds.flatMap((c) => c.b), [0, 0, 8, 16, 30, 54][rank]) : '');
  }
  return `<svg class="bonsai ${cls}" viewBox="0 0 200 200" aria-hidden="true">${s}</svg>`;
}

// ---------- Emblèmes : un sceau par rang ----------
const SEAL = 'M32 3C41 2.500 50 7 55.500 14.500S62 31 60.500 39 51 55.500 43 59 25 62 17 57.500 4.500 45 3.500 36 6 18 13 11 23.500 3.500 32 3Z';
const SIGN = [
  '<path class="s" d="M32 46V32M22 47H42"/><path class="p" d="M32 33C31 25 24 21 17.500 22 18 29.500 24 34.500 32 33ZM32 30C32 22 39 16.500 47 17.500 47.500 26 40.500 31.500 32 30Z"/>', // pousse
  '<path class="s" style="stroke-width:4.200" d="M45.500 14.500 33 32"/><path class="p" d="M34.800 29.500 29.500 26C24 31 25 37 19.500 41.500 28 42 34.500 38.500 36.800 31Z"/><path class="s" d="M17 48.500C24 45.500 31 50.500 45 46.500"/>', // pinceau
  '<path class="p" d="M12.500 42 25.500 21.500 33 32.500 38.500 25.500 51.500 42Z"/><circle class="p" cx="43" cy="18" r="4.200"/><path class="b" d="M29.500 42.500C26 41 28 38 32 36"/><path class="s" d="M20 48.500H44"/>', // montagne et route
  '<path class="p" d="M12 43C16 26 27 16.500 38.500 19.500 47.500 22 48.500 31.500 41.500 33.500 37 34.500 34 31 36.500 28 29.500 28.500 29 38.500 36 41.500 41.500 43.800 47 42.500 52 39.500 49.500 45.500 44 48.500 36 48.500H15C12.500 48.500 11.500 46 12 43Z"/>', // vague
  '<path class="s" style="stroke-width:3.600" d="M29 47C35 41 26 36 33 26"/><path class="p" d="M22 23C22 17 28 14 34 15.500 41 14.500 45 19 43.500 23.500ZM12.500 34.500C13 29.500 18 28 21.500 29 26 29 27.500 32 27 34.500ZM35 36C35 31.500 40 29.500 44 30.500 49 30.500 51.500 33 51 36Z"/><path class="s" d="M19 48H45"/>', // bonsaï
  '<circle class="p" cx="32" cy="25" r="11.500"/><path class="s" d="M13 39.500C20 35.500 26 41.500 33 39 40 36.500 45 37.500 51 39.500M19 45.500C25 43 30 47.500 36 45.500 40 44 43 44.500 46 45.500M26 51.200C30 49.700 34 52 38 51.200"/>', // soleil et horizon
];
export const crest = (i, off = false) => `<svg class="crest cr${i} ${off ? 'off' : ''}" viewBox="0 0 64 64" aria-hidden="true"><path class="bg" transform="rotate(${(i * 67) % 360} 32 32)" d="${SEAL}"/><circle class="in" cx="32" cy="32" r="25.500"/>${SIGN[i]}</svg>`;
