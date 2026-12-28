// « Mon chemin » (28/12/2026) : points, rangs et souvenirs. Tout se recalcule depuis les notes existantes.
// Règles à ne pas assouplir :
// - on compte des journées, pas des performances : 1 point par domaine et par jour, quelle que soit la quantité ;
// - 3 points au plus par jour, 15 par semaine : deux jours sans rien sont toujours permis, et un jour de repos peut être complet ;
// - jamais de point pour un poids, une mesure, une photo, une calorie, une distance, une charge ou une donnée de santé importée ;
// - rien ne baisse : le plus haut total atteint est gardé (`state.journey.top`), même après une pause ou une correction.
import { state, saveJourney } from './state.js';
import { today, weekStart, addDays, diffDays } from './dates.js';
import { hasCheckin, waterGoalReached, weekSummary } from './stats.js';
import { gains } from './wins.js';

export const DAY_MAX = 3; export const WEEK_MAX = 15;
// [points, nom, nom au féminin, sens]
export const RANKS = [
  [0, 'Apprenti', 'Apprentie', 'Oser commencer'],
  [40, 'Disciple', 'Disciple', 'Apprendre à se connaître'],
  [150, 'Voyageur', 'Voyageuse', 'Trouver sa propre route'],
  [350, 'Guerrier', 'Guerrière', 'Se battre pour soi, jamais contre soi'],
  [700, 'Maître', 'Maître', 'Agir avec justesse'],
  [1200, 'Légende', 'Légende', 'Une histoire à soi'],
];
export const rankName = (i, sex = state.profile.sex) => RANKS[i][sex === 'femme' ? 2 : 1];
// [identifiant, nom, icône, couleur, ce qui compte]
export const FAMILIES = [
  ['move', 'Bouger', 'sport', 'var(--coral)', 'Une séance, une marche ou dix minutes de mouvement.'],
  ['eat', 'Se nourrir', 'bowl', 'var(--sun)', 'Un repas noté, ou ton objectif d’eau.'],
  ['rest', 'Récupérer', 'moon', 'var(--water)', 'Un jour de repos, ton sommeil noté ou des étirements.'],
  ['care', 'Prendre soin', 'leaf', 'var(--sage)', 'Ton ressenti, une petite habitude ou une routine bien-être.'],
];

const MOVE = ['move10']; const REST = ['bed', 'stretch']; // habitudes de départ ; toute autre habitude compte dans « Prendre soin »
const ticked = (d) => Object.keys(d?.habits || {}).filter((h) => d.habits[h]);
const ate = (d) => Object.values(d?.meals || {}).some((m) => m?.status) || !!d?.food?.length;

// Domaines nourris un jour donné. `done` : au moins une séance ou activité ce jour-là
export function familiesOf(d, done, profile, t = today()) {
  const h = ticked(d); const c = d?.checkin || {}; const out = [];
  const feel = Object.keys(c).some((k) => k !== 'sleepHours' && k !== 'sleepQuality') && hasCheckin({ checkin: { ...c, sleepHours: null, sleepQuality: null } });
  const slept = c.sleepHours != null || c.sleepQuality != null; const water = !!d?.water && waterGoalReached(d, profile);
  const noted = feel || slept || h.length > 0 || ate(d) || (d?.water || 0) > 0 || !!d?.care?.length;
  if (done || h.some((x) => MOVE.includes(x))) out.push('move');
  if (ate(d) || water) out.push('eat');
  if (slept || h.some((x) => REST.includes(x)) || (noted && !done && d.id < t)) out.push('rest'); // la journée en cours n'est pas encore un jour de repos
  if (feel || d?.care?.length || h.some((x) => !MOVE.includes(x) && !REST.includes(x))) out.push('care');
  return out;
}

// Total et nombre de jours par domaine
export function tally({ days, workouts }, profile = state.profile, t = today()) {
  const did = new Set(workouts.map((w) => w.date).filter((d) => d && d <= t)); const byId = new Map(days.filter((d) => d.id <= t).map((d) => [d.id, d]));
  const weeks = new Map(); const n = { move: 0, eat: 0, rest: 0, care: 0 }; const recent = { ...n }; const from = addDays(t, -27);
  for (const id of new Set([...did, ...byId.keys()])) {
    const f = familiesOf(byId.get(id) || { id }, did.has(id), profile, t); if (!f.length) continue;
    for (const k of f) { n[k]++; if (id >= from) recent[k]++; }
    const w = weekStart(id); weeks.set(w, (weeks.get(w) || 0) + Math.min(DAY_MAX, f.length));
  }
  return { points: [...weeks.values()].reduce((s, x) => s + Math.min(WEEK_MAX, x), 0), n, recent };
}

export function rankOf(points) {
  let i = 0; RANKS.forEach(([min], k) => { if (points >= min) i = k; });
  const next = RANKS[i + 1]; return { i, points, last: !next, progress: next ? (points - RANKS[i][0]) / (next[0] - RANKS[i][0]) : 1, next: next ? i + 1 : null };
}

// Où j'en suis. Le plus haut total est enregistré, pour que rien ne redescende.
export async function journeyNow(data, t = today()) {
  const x = tally(data, state.profile, t); const j = state.journey || {}; const points = Math.max(x.points, j.top || 0);
  if (points > (j.top || 0)) await saveJourney({ top: points });
  const r = rankOf(points);
  const need = (RANKS[r.next ?? r.i][0]) * 0.35; const share = Object.fromEntries(Object.entries(x.n).map(([k, v]) => [k, Math.min(1, v / need)])); // part de chaque domaine dans la forme de l'arbre
  return { ...r, n: x.n, share, recent: x.recent, fresh: j.seen != null && r.i > j.seen, first: j.seen == null };
}
export const seenRank = (i) => (state.journey?.seen === i ? null : saveJourney({ seen: Math.max(i, state.journey?.seen ?? 0) }));

// ---------- Souvenirs : de petites réussites, acquises une fois pour toutes ----------
// Chaque souvenir donne la date du fait qui l'a créé, ou null. Aucun ne dépend d'un poids ni d'une performance à atteindre.
export function souvenirs({ days, workouts, measurements = [], photos = [] }, { profile = state.profile, goals = state.weeklyGoals, habits = state.habits } = {}, t = today()) {
  const ws = workouts.filter((w) => w.date <= t).sort((a, b) => a.date.localeCompare(b.date) || (a.createdAt || 0) - (b.createdAt || 0)); const ds = days.filter((d) => d.id <= t).sort((a, b) => a.id.localeCompare(b.id));
  const nth = (l, n) => l[n - 1]?.date || l[n - 1]?.id || null; const on = (f, n) => nth(ds.filter(f), n);
  const weeks = [...new Set(ws.map((w) => weekStart(w.date)))].filter((w) => weekSummary(w, { days, workouts: ws, profile, goals }).done.sessions).map((w) => { const l = ws.filter((x) => weekStart(x.date) === w); return { date: l[Math.min(l.length, Math.max(1, goals.sessions || 1)) - 1].date }; });
  let back = null; for (let i = 1; i < ws.length && !back; i++) if (diffDays(ws[i - 1].date, ws[i].date) >= 7) back = ws[i].date;
  let better = null; for (let i = 1; i < ws.length && !better; i++) if (!(ws[i].pain || []).length && gains(ws[i], ws.slice(0, i)).length) better = ws[i].date;
  const rooted = habits.map((h) => on((d) => d.habits?.[h.id], 21)).filter(Boolean).sort()[0] || null;
  const home = []; for (const d of ds) for (const m of Object.values(d.meals || {})) if (m?.status && m.r) home.push({ date: d.id });
  const tape = measurements.filter((m) => ['waist', 'belly', 'hips', 'arm', 'thigh', 'chest'].some((k) => m[k] != null)).map((m) => m.date).sort()[0] || null;
  return [
    ['first', 'sport', 'Première séance', nth(ws, 1)], ['back', 'refresh', 'Retour en douceur', back], ['week', 'calendar', 'Première semaine régulière', nth(weeks, 1)],
    ['checkin7', 'love', 'Sept jours à l’écoute de toi', on(hasCheckin, 7)], ['water10', 'drop', 'Dix jours bien hydratés', on((d) => d.water && waterGoalReached(d, profile), 10)], ['meals10', 'bowl', 'Dix repas maison', nth(home, 10)],
    ['walk10', 'walk', 'Dix marches', nth(ws.filter((w) => w.activity === 'walk'), 10)], ['better', 'progress', 'Premier progrès sur un exercice', better], ['habit', 'leaf', 'Une habitude installée', rooted],
    ['sleep14', 'moon', 'Quatorze nuits notées', on((d) => d.checkin?.sleepHours != null, 14)], ['care5', 'stretch', 'Cinq moments pour toi', on((d) => d.care?.length, 5)], ['five', 'flame', 'Cinq séances', nth(ws, 5)],
    ['ten', 'dumbbell', 'Dix séances', nth(ws, 10)], ['weeks4', 'star', 'Quatre semaines régulières', nth(weeks, 4)], ['twentyfive', 'sun', 'Vingt-cinq séances', nth(ws, 25)],
    ['weeks12', 'peak', 'Douze semaines régulières', nth(weeks, 12)], ['fifty', 'trophy', 'Cinquante séances', nth(ws, 50)], ['measure', 'ruler', 'Premières mesures', tape],
    ['photo', 'camera', 'Première photo', photos.map((p) => p.date).sort()[0] || null],
  ].map(([id, icon, label, date]) => ({ id, icon, label, date }));
}
