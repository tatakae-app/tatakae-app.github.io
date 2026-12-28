// Calculs : planning sportif, bilans hebdo, activité, tendances bien-être.
// Points, rangs et souvenirs : js/core/journey.js.
import { on as runOn, runLimits } from './run.js';
import { sleepOf } from '../integrations/health.js';
import { WORKOUTS } from '../data/workouts.js';
import { state } from './state.js';
import { paused, pausedDays } from './pause.js';
import { on as progOn, slotOn, TYPES } from './program.js';
import { weekDays, weekStart, diffDays, jsDay, today, addDays } from './dates.js';

const EPOCH = '2024-01-01'; // un lundi

const orderMonFirst = (d) => (d === 0 ? 7 : d);

// Séance prévue un jour donné (ou null si jour de repos)
// Un programme actif (Mes séances) remplace le cycle A, B, C.
// Une séance déplacée (state.coach.moves) quitte son jour et s'ajoute à un jour libre ; un jour déjà pris garde la sienne.
export function plannedWorkout(dateKey, profile) {
  if (paused('seances', dateKey)) return null; // en pause : rien de prévu, donc rien à rattraper
  if (progOn(state.prog) && dateKey >= state.prog.start) return plannedBase(dateKey, profile); // ses déplacements sont dans ses semaines
  const moves = state.coach?.moves || []; const base = moves.some((m) => m.from === dateKey) ? null : plannedBase(dateKey, profile); if (base) return base;
  const m = moves.find((x) => x.to === dateKey); const w = m && plannedBase(m.from, profile); return w ? { ...w, moved: m.from } : null;
}
export function plannedBase(dateKey, profile) {
  if (paused('seances', dateKey)) return null;
  if (progOn(state.prog) && dateKey >= state.prog.start) return fromProgram(dateKey);
  const r = state.run; if (r?.solo && runOn(r) && !r.finished && !runLimits({ injuries: profile.injuries, flags: state.nutri?.flags, restricted: state.walkPrefs?.restricted, cleared: r.cleared }).stop) return null; // programme 100 % course
  const prog = state.programs.find((p) => p.active);
  if (prog) {
    const s = state.sessions.find((x) => x.id === prog.days[jsDay(dateKey)] && x.items.length);
    return s ? { custom: true, id: s.id, short: '', name: s.name, tagline: prog.name, session: s } : null;
  }
  const days = [...(profile.trainingDays || [])].sort((a, b) => orderMonFirst(a) - orderMonFirst(b));
  const wd = jsDay(dateKey);
  const idx = days.indexOf(wd);
  if (idx < 0) return null;
  const weekIndex = Math.floor(diffDays(EPOCH, weekStart(dateKey)) / 7);
  return WORKOUTS[(weekIndex * days.length + idx) % WORKOUTS.length];
}

// « Mon programme » : la séance du jour, avec ses exercices s'il y en a (une vidéo ou une marche n'en a pas)
function fromProgram(date) {
  const s = slotOn(state.prog, date); if (!s || s.off) return null; const own = s.fmt === 'own' ? state.sessions.find((x) => x.id === s.own) : null;
  const cat = { renfo: 'full', cardio: 'cardio' }[s.type] || 'mobilite';
  return { custom: true, prog: true, id: s.id, short: '', name: s.name, tagline: 'Mon programme', date, slot: s, minutes: s.min, session: own ? { ...own, id: s.id } : { id: s.id, name: s.name, cat, place: s.place || 'maison', goal: s.goal, items: s.items || [] }, type: TYPES[s.type] };
}
export const workoutsOn = (dateKey, workouts) => workouts.filter((w) => w.date === dateKey);

const CHECK_KEYS = ['mood', 'energy', 'sleepHours', 'sleepQuality', 'motivation', 'stress', 'fatigue', 'soreness', 'hunger'];
export const hasCheckin = (d) => !!d?.checkin && CHECK_KEYS.some((k) => d.checkin[k] != null);

export function waterGoalReached(day, profile) {
  return (day?.water || 0) >= (day?.waterGoal || profile.waterGoalGlasses || 6); // l'objectif du jour concerné, s'il a changé depuis
}

// Objectif de la semaine ramené aux jours sans pause ; null = toute la semaine est en pause
function fairGoal(n, mod, wd) {
  const on = wd.filter((d) => !paused(mod, d)).length;
  return on === 7 ? n : on ? Math.min(on, Math.max(1, Math.round((n * on) / 7))) : null;
}
export function weekSummary(refKey, { days, workouts, profile, goals: full }) {
  const wd = weekDays(refKey);
  const goals = { ...full, sessions: fairGoal(full.sessions, 'activite', wd), checkins: fairGoal(full.checkins, 'quotidien', wd), waterDays: fairGoal(full.waterDays, 'quotidien', wd) };
  const set = new Set(wd);
  const dayMap = Object.fromEntries(days.filter((d) => set.has(d.id)).map((d) => [d.id, d]));
  const sessions = workouts.filter((w) => set.has(w.date)).length;
  const checkins = wd.filter((k) => hasCheckin(dayMap[k])).length;
  const waterDays = wd.filter((k) => waterGoalReached(dayMap[k], profile)).length;
  const habitTicks = wd.reduce((s, k) => s + Object.values(dayMap[k]?.habits || {}).filter(Boolean).length, 0);
  return {
    days: wd, sessions, checkins, waterDays, habitTicks,
    goals,
    done: {
      sessions: goals.sessions != null && sessions >= goals.sessions,
      checkins: goals.checkins != null && checkins >= goals.checkins,
      waterDays: goals.waterDays != null && waterDays >= goals.waterDays,
    },
  };
}

// ---------- Activité / reprise ----------
export function lastActiveDate(days, workouts) {
  let last = null;
  for (const w of workouts) if (!last || w.date > last) last = w.date;
  for (const d of days) {
    const active = d.checkin || (d.water || 0) > 0 || Object.values(d.habits || {}).some(Boolean);
    if (active && (!last || d.id > last)) last = d.id;
  }
  return last;
}

// Jours d'absence, sans compter ceux passés en pause
export function daysAway(days, workouts) {
  const last = lastActiveDate(days, workouts);
  if (!last) return null;
  return Math.max(0, diffDays(last, today()) - pausedDays(['seances', 'activite', 'quotidien'], addDays(last, 1), today()));
}

export function lastWorkoutGap(workouts) {
  if (!workouts.length) return null;
  const last = workouts.reduce((m, w) => (w.date > m ? w.date : m), workouts[0].date);
  return diffDays(last, today());
}

// Nombre de semaines avec au moins une séance (cumulatif, jamais remis à zéro)
export function activeWeeks(workouts) {
  return new Set(workouts.map((w) => weekStart(w.date))).size;
}

// ---------- Tendances bien-être (observations, jamais de diagnostic) ----------
const avg = (arr) => (arr.length ? arr.reduce((s, x) => s + x, 0) / arr.length : null);

export function wellbeingInsights(days, workouts, profile) {
  const out = [];
  const withC = days.filter((d) => d.checkin);
  const MIN = 4;
  const sportDates = new Set(workouts.map((w) => w.date));

  // Sommeil → énergie
  const goodSleep = withC.filter((d) => sleepOf(d) >= 7 && d.checkin.energy);
  const lowSleep = withC.filter((d) => sleepOf(d) && sleepOf(d) < 7 && d.checkin.energy);
  if (goodSleep.length >= MIN && lowSleep.length >= MIN) {
    const a = avg(goodSleep.map((d) => d.checkin.energy)); const b = avg(lowSleep.map((d) => d.checkin.energy));
    if (Math.abs(a - b) >= 0.4) out.push({ icon: 'moon', emoji: '🌙', color: 'plum', text: `Les jours qui suivent une nuit de 7 h ou plus, ton énergie moyenne est de ${a.toFixed(1)}/5, contre ${b.toFixed(1)}/5 après une nuit plus courte.` });
  }
  // Sport → humeur du lendemain/jour même
  const moodSport = withC.filter((d) => sportDates.has(d.id) && d.checkin.mood);
  const moodNo = withC.filter((d) => !sportDates.has(d.id) && d.checkin.mood);
  if (moodSport.length >= MIN && moodNo.length >= MIN) {
    const a = avg(moodSport.map((d) => d.checkin.mood)); const b = avg(moodNo.map((d) => d.checkin.mood));
    if (a - b >= 0.3) out.push({ icon: 'sport', emoji: '✨', color: 'coral', text: `Ton humeur est en moyenne à ${a.toFixed(1)}/5 les jours où tu bouges, contre ${b.toFixed(1)}/5 les autres jours.` });
  }
  // Hydratation → énergie
  const hyd = withC.filter((d) => waterGoalReached(d, profile) && d.checkin.energy);
  const lowH = withC.filter((d) => !waterGoalReached(d, profile) && d.checkin.energy);
  if (hyd.length >= MIN && lowH.length >= MIN) {
    const a = avg(hyd.map((d) => d.checkin.energy)); const b = avg(lowH.map((d) => d.checkin.energy));
    if (a - b >= 0.4) out.push({ icon: 'drop', emoji: '💧', color: 'sky', text: `Les jours où tu atteins ton objectif d’eau, ton énergie déclarée est un peu plus haute (${a.toFixed(1)} contre ${b.toFixed(1)}).` });
  }
  // Stress
  const recent = withC.filter((d) => d.id >= addDays(today(), -14) && d.checkin.stress);
  if (recent.length >= MIN) {
    const s = avg(recent.map((d) => d.checkin.stress));
    if (s >= 3.8) out.push({ icon: 'love', emoji: '🫶', color: 'sun', text: 'Ton stress déclaré est plutôt élevé ces deux dernières semaines. Une séance courte, une marche ou 5 minutes de respiration peuvent aider à souffler — et en parler autour de toi aussi.' });
  }
  return out;
}

export function series(days, field, fromKey) {
  return days
    .map((d) => ({ id: d.id, v: field === 'sleepHours' ? sleepOf(d) : d.checkin?.[field] }))
    .filter((d) => d.id >= fromKey && d.v != null && d.v !== '')
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((d) => ({ x: d.id, y: Number(d.v) }));
}
