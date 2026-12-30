// Les deux personnages de TATAKAE : le dessin de la planche fournie par la personne (28/12/2026), mis en couleur.
// Règle : ne jamais redessiner ni déformer les personnages. Seules les couleurs de la peau, des cheveux (et des yeux,
// qui suivent les cheveux) changent. persos/*.png ne sont pas des images à afficher : trois plans de mesures empilés,
// produits par docs/avatar-planche/split.js. Plan 1 : clarté, ombre, transparence. Plan 2 : peau, cheveux, tenue.
// Plan 3 : iris, blanc de l'œil, joues et bouche. La tenue de sport se pose par-dessus : outfit.js.
import { SKINS, HAIRS, getAvatar, cleanAvatar } from './avatar.js';
import { dress } from './outfit.js';

export const WHO = {
  f: { file: 'fille', cloth: '#D8472A', fill: 113, ink: 38, fade: [1, 0.14, 200, 200], blush: 0.34, bust: [79, 5, 270, 270] },
  m: { file: 'garcon', cloth: '#52688F', fill: 80, ink: 24, fade: [1.04, 0.16, 60, 133], blush: 0.16, bust: [92, -9, 226, 226] },
};
const EYES = { noir: '#8A5636', brun: '#A8623E', chatain: '#7A7A45', auburn: '#5F8060', blond: '#5B86AC', gris: '#6A7E98', prune: '#8A5A86' };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t); const INK = hex('#22100F');
// Dégradé : clarté du dessin → couleur
function ramp(stops, size, at) {
  const o = new Float32Array(size * 3);
  for (let k = 0; k < size; k++) { const t = at(k); let i = 0; while (i < stops.length - 2 && t > stops[i + 1][0]) i += 1; const [a, ca] = stops[i]; const [b, cb] = stops[i + 1]; o.set(mix(ca, cb, clamp((t - a) / (b - a))), k * 3); }
  return o;
}
// px : les trois plans (RGBA), l'un sous l'autre. Rend l'image colorée, fond transparent.
export function tint(px, W, H, { body, skin, hair, cloth }) {
  const who = WHO[body]; const K = hex(SKINS[skin][1]); const R = hex(HAIRS[hair][1]); const V = hex(cloth || who.cloth); const I = hex(EYES[hair]);
  const lum = (R[0] * 0.3 + R[1] * 0.59 + R[2] * 0.11) / 255; const dark = [0.84, 0.69, 0.7]; const fold = [0.74, 0.66, 0.72]; const shade = K.map((v, i) => v * dark[i]);
  const sk = ramp([[0.14, mix(K, INK, 0.93)], [0.5, mix(K, hex('#4A1717'), 0.72)], [0.8, mix(K, shade, 0.95)], [0.9, mix(K, shade, 0.45)], [0.95, K], [1.2, K]], 256, (l) => l / 234);
  const cl = ramp([[0.14, mix(V, INK, 0.9)], [0.55, mix(V, INK, 0.6)], [0.86, mix(V, INK, 0.26)], [0.94, V], [1.2, V]], 256, (l) => l / 239);
  const hi = lum < 0.35 ? mix(R, hex('#E8A98A'), 0.42) : mix(R, [255, 250, 238], 0.55);
  const ha = ramp([[0, mix(R, INK, lum > 0.4 ? 0.8 : 0.88)], [0.5, mix(R, INK, 0.5)], [0.82, mix(R, INK, 0.2)], [1.02, mix(R, [255, 220, 190], 0.05)], [1.22, mix(R, hi, 0.55)], [1.45, hi]], 301, (k) => k / 200);
  const white = ramp([[0, INK], [1, [255, 252, 248]]], 256, (l) => (l - 60) / 175); const I2 = mix(I, INK, 0.45); const I3 = mix(I, [255, 235, 205], 0.28);
  const eye = ramp([[0, INK], [0.45, I2], [1, I3], [1.4, [255, 255, 255]]], 256, (l) => (l - 45) / 125);
  const cheek = mix(K, hex('#E2503F'), 0.6); const lip = hex('#9A3F38'); const [f0, f1, y0, dy] = who.fade;
  const n = W * H * 4; const o = new Uint8ClampedArray(n);
  for (let i = 0; i < n; i += 4) {
    const alpha = px[i + 2]; if (!alpha) continue; const L = px[i]; const s = (px[i + 1] / 255) * 0.8; const a = i + n; const b = a + n;
    const sum = px[a] + px[a + 1] + px[a + 2] || 255; const ws = px[a] / sum; const wh = px[a + 1] / sum; const wc = px[a + 2] / sum; const e = px[b + 2]; const ir = px[b] / 255; const w = (px[b + 1] / 255) * (1 - ir);
    let h = 0; if (wh) h = Math.max(0, Math.min(300, Math.round(((L - who.ink) / (who.fill - who.ink)) * (f0 - f1 * clamp((((i >> 2) / W | 0) - y0) / dy)) * 200))) * 3;
    for (let j = 0; j < 3; j++) {
      let v = 0;
      if (ws) { let k = sk[L * 3 + j] * (1 + (dark[j] - 1) * s); if (e > 250) { if (L < 215) k += (lip[j] - k) * Math.min(0.3, (222 - L) / 140); } else if (e && L > 190) k += (cheek[j] - k) * (e / 200) * who.blush; v += k * ws; }
      if (wc) v += cl[L * 3 + j] * (1 + (fold[j] - 1) * s) * wc;
      if (wh) v += ha[h + j] * wh;
      if (w) v += (white[L * 3 + j] - v) * w;
      if (ir) v += (eye[L * 3 + j] - v) * ir;
      o[i + j] = v;
    }
    o[i + 3] = alpha;
  }
  return o;
}

// ---------- Dans la page ----------
const keyOf = (a, bust) => `${a.body}-${a.skin}-${a.hair}${bust ? '-tete' : ''}`;
const maps = {}; const urls = new Map(); const pending = new Set(); const EMPTY = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const load = (body) => (maps[body] ||= (async () => {
  const r = await fetch(new URL(`./persos/${WHO[body].file}.png`, import.meta.url)); if (!r.ok) throw new Error(`Personnage ${body} : ${r.status}`);
  const src = URL.createObjectURL(await r.blob()); const im = new Image(); im.src = src; await im.decode(); URL.revokeObjectURL(src);
  const W = im.naturalWidth; const H = im.naturalHeight / 3; const x = canvas(W, H * 3).getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); return { W, H, px: x.getImageData(0, 0, W, H * 3).data };
})().catch((e) => { delete maps[body]; throw e; }));
const toUrl = (c) => new Promise((ok, no) => { c.toBlob((b) => (b ? ok(URL.createObjectURL(b)) : no(new Error('image vide'))), 'image/png'); });
async function make(a) {
  const id = keyOf(a); if (urls.has(id) || pending.has(id)) return; pending.add(id);
  try {
    const { W, H, px } = await load(a.body); const paint = (p, cloth) => { const v = canvas(W, H); v.getContext('2d').putImageData(new ImageData(tint(p, W, H, { ...a, cloth }), W, H), 0, 0); return v; };
    const c = await dress(paint(px), px, W, H, a.body, paint);
    const [x, y, w, h] = WHO[a.body].bust; const t = canvas(160, 160); const g = t.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, x, y, w, h, 0, 0, 160, 160);
    const [full, head] = await Promise.all([toUrl(c), toUrl(t)]); urls.set(id, full); urls.set(keyOf(a, true), head);
    for (const el of document.querySelectorAll('image[data-perso]')) if (urls.has(el.dataset.perso)) el.setAttribute('href', urls.get(el.dataset.perso));
  } catch (e) { console.info('Personnage non chargé', e?.message || e); } finally { pending.delete(id); }
}
// box : place réservée, « x y largeur hauteur » (seules les dimensions comptent). Le personnage est posé en bas, entier.
export function person({ avatar, box = '0 0 132 128', cls = '', bust = false } = {}) {
  const a = avatar ? cleanAvatar(avatar) : getAvatar(); const id = keyOf(a, bust); if (!urls.has(id) && typeof document !== 'undefined' && document.createElement) make(a);
  const [, , w, h] = bust ? [0, 0, 40, 40] : box.split(' ').map(Number); const rx = Math.round(h * 0.13);
  return `<svg class="fig perso ${bust ? 'bust' : ''} ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${bust ? '' : `<ellipse class="p-sol" cx="${w / 2}" cy="${h - 2.5}" rx="${rx}" ry="2.4"/>`}<image data-perso="${id}" href="${urls.get(id) || EMPTY}" width="${w}" height="${h - (bust ? 0 : 1)}" preserveAspectRatio="xMidYMax meet"/></svg>`;
}
