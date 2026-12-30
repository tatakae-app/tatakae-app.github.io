// Séance déjà faite, notée après coup (demandé le 30/12/2026). La personne dit ce qu'elle a fait et combien de temps :
// aucun chrono, aucune charge inventée, aucun ressenti supposé (donc aucune progression proposée à partir d'elle seule).
import { minutesOf } from './training.js';
import { diffDays } from './dates.js';

// Minutes tapées à la main : entier de 1 à 600, sinon null
export const readMin = (v) => { const n = Math.round(Number(String(v ?? '').trim().replace(',', '.'))); return Number.isFinite(n) && n >= 1 && n <= 600 ? n : null; };
export const okDate = (d, today) => /^\d{4}-\d{2}-\d{2}$/.test(d || '') && diffDays(d, today) >= 0;
export const guessMin = (items) => (items.length ? minutesOf(items) : null);
export const formatOf = (m) => (m < 15 ? 'mini' : m < 25 ? 'short' : 'full');
// Le chrono est resté presque vide alors que beaucoup de séries sont notées : la durée mesurée n'est sûrement pas la vraie
export const tooFast = (measured, items) => { const g = guessMin(items); return !!g && g >= 8 && measured < g * 0.4; };

const setsOf = (i) => Array.from({ length: Math.max(1, i.sets || 1) }, () => (i.mode === 'reps' ? { reps: i.reps, kg: i.kg || null } : { sec: i.sec }));
// s : { id, name, cat, place, path, short } ; items : seulement ce qui a été fait
export const pastLog = (s, items, { date, minutes, feeling = null }, names = {}) => ({
  kind: 'custom', sessionId: s.id, title: s.name, cat: s.cat, place: s.place, date, minutes, format: formatOf(minutes), feeling, note: '', pain: [], after: true, ...(s.short ? { short: true } : {}), ...(s.path ? { path: s.path } : {}),
  ex: items.map((i) => ({ ex: i.ex, name: names[i.ex]?.name, mode: i.mode, plan: { sets: i.sets, reps: i.reps, kg: i.kg ?? null, sec: i.sec }, sets: setsOf(i), fb: null, from: null, reason: null, ...(i.w ? { w: i.w } : {}) })),
});
