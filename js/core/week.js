// Bilan de la semaine (27/12/2026) : ce qui est noté du lundi au dimanche, puis UNE proposition pour la suite.
// Règles à ne pas assouplir : rien n'est jamais présenté comme manqué ; une semaine avec pause ne se compare pas
// et ne reçoit pas de proposition ; un objectif ne monte jamais tout seul ; rien ne change sans l'accord de la personne.
import { addDays, weekStart, weekday, today } from './dates.js';
import { period, firstNote } from './report.js';
import { gains } from './wins.js';
import { EX } from '../data/exercises.js';

export function weekReport(ref, data, t = today()) {
  const from = weekStart(ref); const end = addDays(from, 6); const to = end > t ? t : end; const now = end >= t;
  const first = firstNote(data.days, data.workouts, t); const pf = addDays(from, -7);
  const cur = period(from, to, data); const old = first && first <= pf ? period(pf, addDays(to, -7), data) : null; // mêmes jours de la semaine d'avant
  const prev = old && !cur.paused && !old.paused ? old : null;
  const asc = [...cur.workouts].sort((a, b) => a.date.localeCompare(b.date) || (a.createdAt || 0) - (b.createdAt || 0)); const best = new Map();
  for (const w of asc) for (const g of gains(w, data.workouts.filter((x) => x.date < w.date || (x.date === w.date && (x.createdAt || 0) < (w.createdAt || 0))))) best.set(g.id, g);
  return { from, end, to, now, full: to === end, cur, prev, wins: [...best.values()].reverse(), hasPrev: !!first && first < from, hasNext: end < t,
    empty: !cur.sessions && !cur.water && cur.energy == null && !cur.habits.some((x) => x.n) };
}

// Une seule idée pour la semaine suivante, la plus utile d'abord. set : ce que « D'accord » modifierait, sinon rien.
export function nextIdea(r, { goal, sleepGoal, program = false }) {
  const { cur, prev } = r; if (cur.paused) return { icon: 'pause', title: 'Reprends quand tu veux', text: 'Il y a eu une pause cette semaine. Rien n’est à rattraper.' };
  if (cur.energy != null && cur.energy <= 2.5) return { icon: 'leaf', title: 'Une semaine plus légère', text: 'Ton énergie était plutôt basse. Tes séances ont presque toutes une version courte : elle compte autant.' };
  if (cur.sleep != null && sleepGoal && cur.sleep <= sleepGoal - 0.75) return { icon: 'moon', title: 'Deux soirs un peu plus tôt', text: 'Tu as dormi un peu moins que ce que tu vises. Avancer le coucher deux soirs suffit pour commencer.' };
  if (!program && r.full && prev && goal > 1 && cur.sessions < goal && prev.sessions < goal) return { icon: 'target', title: `Viser ${goal - 1} ${goal - 1 > 1 ? 'séances' : 'séance'} par semaine`, text: 'Un objectif facile à tenir aide plus qu’un objectif trop haut. Tu pourras le remonter quand tu veux.', set: { sessions: goal - 1 } };
  if (cur.sessions && goal && cur.sessions >= goal) return { icon: 'check', title: 'Refais pareil', text: 'Ce rythme te convient. Pas besoin d’en ajouter.' };
  return { icon: 'walk', title: 'Un premier petit pas', text: 'Choisis un moment pour une marche ou une séance de 10 minutes. Le reste viendra ensuite.' };
}

// Les deux phrases qui précèdent la proposition : ce qui a marché, et ce qui a été plus difficile, seulement si la personne l'a noté.
// Un objectif de séances non atteint n'est jamais donné comme une difficulté.
export function weekStory(r, { goal, sleepGoal } = {}) {
  const { cur: c, wins } = r; const n = c.sessions; const times = `${n} ${n > 1 ? 'séances ou activités' : 'séance ou activité'}`; const h = c.habits.find((x) => x.n >= 3); const d = (v) => String(Math.round(v * 10) / 10).replace('.', ',');
  const good = wins.length && EX[wins[0].id] ? `Tu as progressé : ${EX[wins[0].id].name.toLowerCase()}.` : n && goal && n >= goal ? `${times} : le rythme que tu t’étais choisi.` : n ? `${times}${c.minutes ? `, ${c.minutes} min en mouvement` : ''}.` : h ? `« ${h.h.label} », ${h.n} jours.` : c.water >= 3 ? `${c.water} jours bien hydratés.` : r.empty ? null : 'Tu as pris le temps de noter comment tu allais.';
  const hard = c.energy != null && c.energy <= 2.5 ? 'Ton énergie était plutôt basse.' : c.sleep != null && sleepGoal && c.sleep <= sleepGoal - 0.75 ? `Tes nuits ont été courtes : ${d(c.sleep)} h en moyenne.` : c.mood != null && c.mood <= 2.5 ? 'Ton humeur a été plutôt basse. Ça mérite de la douceur, et d’en parler si ça dure.' : null;
  return { good, hard };
}

// Semaine à proposer sur l'accueil : celle qui finit le dimanche, ou la précédente le lundi. null si déjà vue ou vide.
export function weekToShow(data, seen, t = today()) {
  const wd = weekday(t); if (wd !== 6 && wd !== 0) return null;
  const from = wd === 6 ? weekStart(t) : addDays(weekStart(t), -7); if (seen && seen >= from) return null;
  const r = weekReport(from, data, t); return r.empty ? null : from;
}
