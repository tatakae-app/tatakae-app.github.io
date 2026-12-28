// Accueil (« A », choisi sur maquettes le 28/12/2026) : le paysage avec l'avatar et le bonsaï, puis une seule action, la journée,
// le prochain repas et la semaine. Rien d'autre à demeure : les chiffres et les bilans sont dans Progrès.
import { guideCard, guideActions } from './guide.js';
import { state, getDay, updateDay, allDays, allWorkouts, getWeekPlan } from '../core/state.js';
import { today, longDate, greeting, diffDays, weekDays, dayShort, addDays, weekday, monthKey, monthName, parse } from '../core/dates.js';
import { icon } from '../core/icons.js';
import { esc, rings, MOODS, scale, toast, plural } from '../core/ui.js';
import { topbar, sec } from '../core/layout.js';
import { plannedWorkout, workoutsOn, daysAway, lastWorkoutGap, hasCheckin } from '../core/stats.js';
import { smallWins } from '../core/wins.js';
import { journeyNow } from '../core/journey.js';
import { winList, rankPill, tree } from './journey.js';
import { comebackMessage, restDayMessage } from '../core/motivation.js';
import { buildSession, estimateMinutes, FORMATS, WK } from '../data/workouts.js';
import { R, SLOTS, MEAL_OF } from '../data/recipes.js';
import { eatenMeal } from '../core/intake.js';
import { landscape, moment } from '../art/scenes.js';
import { figure } from '../art/figure.js';
import { plate, emptyPlate } from '../art/plates.js';
import { isAvoided, minutesOf, shortTimes } from '../core/training.js';
import { startLive } from './live.js';
import { resumeOuting } from './sortie.js';
import { shortSheet } from './sessions.js';
import { guidedPath, guidedName } from './player.js';
import { backup, backupDue, snoozeBackup } from '../core/backup.js';
import { outsideSheet } from './planning.js';
import { awake } from '../core/meals.js';
import { paused } from '../core/pause.js';
import { wkLevel } from '../core/coaching.js';
import { pauseCard, pauseActions } from './pause.js';
import { plannedRun, syncRun, goSession, fitToday } from './run.js';
import { totalSec } from '../core/run.js';
import { applied } from '../core/coachday.js';
import { coachActions, choiceButtons } from './coachday.js';
import { progCard, progActions } from './program.js';
import { prog, slot as progSlot } from '../core/programday.js';
import { slotState } from '../core/program.js';
import { weekCard } from './week.js';
import { app } from '../app.js';

const wide = globalThis.matchMedia?.('(min-width: 1100px)'); const isWide = () => !!wide?.matches;
wide?.addEventListener?.('change', () => { if (document.querySelector('.home-cols, .home-flow')) app.refresh(); });

let ctx = {};
let format = null; // durée choisie (null = suggestion)

const COVER = { A: 'biceps-curl', B: 'side-plank', C: 'shadow-box' };
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);

// Prochain repas selon l'heure et ce qui est déjà coché
function nextSlot(dayPlan, day) {
  const h = new Date().getHours() + new Date().getMinutes() / 60;
  const until = { breakfast: 10.5, lunch: 14.5, snack: 18, dinner: 24 };
  return ['breakfast', 'lunch', 'snack', 'dinner'].find((s) => dayPlan[s] && h < until[s] && !day.meals?.[s]?.status) || null;
}

function summary(planned, done, dayPlan, slot) {
  const m = slot && dayPlan[slot];
  const dish = m ? (R[m.r] ? lower(R[m.r].name) : m.text) : null;
  const when = { breakfast: 'au petit-déjeuner', lunch: 'à midi', snack: 'en collation', dinner: 'ce soir' }[slot];
  const r = ctx.run; const move = r && !r.done ? `Au programme : ${esc(lower(r.s.name))}${planned && !done.length ? ` et ${esc(lower(planned.name))}` : ''}.` : done.length ? `${done[0].kind === 'activity' ? 'Activité' : 'Séance'} faite, ${done[0].minutes || '—'} min.` : planned ? `Au programme : ${esc(lower(planned.name))}.` : paused('seances') ? 'Pause en cours, rien n’est attendu.' : 'Pas de séance aujourd’hui.';
  return `${move}${dish ? ` Et ${when}, ${esc(dish)}.` : ''}`;
}

// Aujourd'hui en un regard, et tout se note ici : eau, humeur, habitudes. Les mêmes données qu'ailleurs, sans score.
let habitsOpen = false; let moodOpen = false; // dépliants gardés ouverts pendant qu'on coche
const HAB = 6; // habitudes visibles d'emblée
function daySummary(planned, done, day, dayPlan) {
  const off = paused('seances'); const quiet = paused('quotidien'); const min = done.reduce((s, w) => s + (w.minutes || 0), 0); const goal = state.profile.waterGoalGlasses || 6; const n = day.water || 0;
  const list = state.habits.filter((h) => h.active); const ticks = list.filter((h) => day.habits?.[h.id]).length; const slots = Object.keys(dayPlan).filter((s) => !MEAL_OF[s]); const ate = slots.filter((s) => day.meals?.[s]?.status).length;
  const third = list.length ? { l: 'Habitudes', a: ticks, b: list.length } : { l: 'Repas notés', a: ate, b: slots.length };
  const rows = [
    { l: 'Bouger', c: 'var(--coral)', v: done.length ? 1 : 0, t: done.length ? `${min || '—'}<small> min</small>` : off ? '<small>En pause</small>' : planned ? '<small>Prévu</small>' : '<small>Repos</small>' },
    { l: 'Eau', c: 'var(--water)', v: n / goal, t: `${n}<small>${quiet ? '' : `/${goal}`}<span class="sr-only"> verres</span></small>`, x: `<div class="stepper"><button data-a="water" data-d="-1" aria-label="Retirer un verre" ${n ? '' : 'disabled'}>${icon('minus')}</button><button data-a="water" data-d="1" aria-label="Ajouter un verre">${icon('plus')}</button></div>` },
    { l: third.l, c: 'var(--sage)', v: third.b ? third.a / third.b : 0, t: `${third.a}<small>${quiet ? '' : `/${third.b}`}</small>` },
  ];
  const mood = day.checkin?.mood;
  return sec('Ma journée', `<div class="day-sum">${rings(rows)}<div class="ds">${rows.map((r) => `<div style="--c:${r.c}" ${r.x ? 'class="act"' : ''}><span><span class="l">${r.l}</span><b class="num">${r.t}</b></span>${r.x || ''}</div>`).join('')}</div></div>
    ${list.length ? habits(list.slice(0, HAB), day) : ''}${list.length > HAB ? `<details class="fold day-hab" ${habitsOpen ? 'open' : ''}><summary data-a="habOpen"><span>Mes autres habitudes</span>${icon('right', 'chev')}</summary>${habits(list.slice(HAB), day)}</details>` : ''}
    <details class="fold day-mood" ${moodOpen ? 'open' : ''}><summary data-a="moodOpen"><span>${mood ? `Humeur : ${MOODS[mood - 1].l.toLowerCase()}` : 'Comment tu te sens ?'}</span><span class="link">${mood ? 'Modifier' : 'Noter'} ${icon('right', 'chev')}</span></summary>${scale({ name: 'mood', value: mood, items: MOODS })}
      <div class="row wrap acts"><button class="txt-btn" data-a="coCheck">${ctx.dec.state.known ? 'Mettre à jour mon état' : 'Dire comment je me sens'}</button><a class="txt-btn" href="#/bien-etre">Tout détailler</a></div></details>`);
}

// Une seule action, avec la phrase du coach au pied. Un signe à montrer à un professionnel de santé reste toujours visible ici.
function now(html, d) {
  const busy = state.live || state.walk?.startedAt || state.guided || state.runLive; const told = !busy && !!choiceButtons(d) && html.includes('class="note"'); // le conseil est déjà écrit sur la séance
  const foot = `${busy ? '' : `<a class="coach-in" href="#/coach">${icon('chat')}<span class="grow">${told ? 'Voir le conseil de ton coach' : esc(d.line)}</span>${icon('right', 'chev')}</a>`}${d.medical.length ? `<p class="note coral" style="margin-top:var(--sp-3)">${icon('alert')}<span>${esc(d.medical[0])} <a class="txt-btn" href="#/coach">Voir</a></span></p>` : ''}`;
  if (!html) return foot ? `<section class="sec coach-only">${foot}</section>` : '';
  const i = html.lastIndexOf('</section>'); return html.slice(0, i) + foot + html.slice(i);
}

// Conseil du coach posé sur la séance prévue : une proposition, avec de quoi la refuser
const adv = () => applied(ctx.dec);
function advice() {
  const x = ctx.dec.train; const b = choiceButtons(ctx.dec); if (!b) return ''; const kept = ctx.dec.choice === 'plan';
  return `<div class="note" style="margin:0 0 var(--sp-3)"><div>${kept ? 'Tu gardes le programme prévu. Écoute-toi.' : `<b>${esc(x.title)}.</b> ${esc(x.text)}`}<div class="row wrap" style="gap:0 var(--sp-4)">${kept || x.swap !== 'soft' ? '' : '<a class="txt-btn" href="#/sport/marche">Marcher</a>'}${b}</div></div></div>`;
}
function session(planned, done, away) {
  if (state.live) return `<section class="sec act"><h2>Séance en cours</h2><p class="tagline">${esc(state.live.name)}</p><a class="btn block" href="#/live">${icon('play')} Reprendre</a></section>`;
  if (state.walk?.startedAt) return `<section class="sec act"><h2>Marche en cours</h2><a class="btn block" href="#/marche" style="margin-top:var(--sp-4)">${icon('play')} Reprendre</a></section>`;
  if (state.guided) return `<section class="sec act"><h2>Séance en cours</h2><p class="tagline">${esc(guidedName())}</p><a class="btn block" href="#/${guidedPath()}">${icon('play')} Reprendre</a></section>`;
  if (state.runLive) return `<section class="sec act"><h2>${state.runLive.done ? 'Course à enregistrer' : 'Course en cours'}</h2><p class="tagline">${esc(state.runLive.name)}</p><a class="btn block" href="#/course">${icon('play')} Reprendre</a></section>`;
  if (ctx.run && !ctx.run.done) {
    const r = ctx.run; const fit = fitToday(r.s, ctx.workouts, r.date); const s = fit.s; const at = `sport/course/seance/${r.entry.i}-${r.slot}`; const other = planned && !done.length;
    return `<section class="sec act"><h2>${esc(s ? s.name : 'Course à pied')}</h2><p class="tagline">${s ? `Course à pied, ${Math.round(totalSec(s.blocks) / 60)} min. ${esc(s.aim)}` : 'Tu as signalé une douleur forte. Laisse-la passer avant de courir.'}</p>${s && fit.note ? `<div class="note" style="margin:0 0 var(--sp-3)"><div>${esc(fit.note)}<br>${adv() || ctx.dec.choice === 'plan' ? choiceButtons(ctx.dec) : ''}</div></div>` : ''}
      ${s ? `<button class="btn block" data-a="runGo" data-i="${r.entry.i}" data-slot="${r.slot}">${icon('play')} Commencer</button>` : ''}<div class="row wrap" style="gap:0 var(--sp-4);margin-top:var(--sp-1)"><a class="txt-btn" href="#/${s ? at : 'sport/course'}">${s ? 'Voir la fiche' : 'Ouvrir la course à pied'} ${icon('right')}</a>${other ? `<a class="txt-btn" href="#/${planned.prog ? `programme/seance/${planned.date}` : planned.custom ? `sport/modele/${planned.id}` : `sport/seance/${planned.id}`}">Aussi prévu : ${esc(planned.name)}</a>` : ''}</div></section>`;
  }
  if (planned?.prog && slotState(planned.slot, done) !== 'done' && !paused('seances')) { const half = slotState(planned.slot, done) === 'part'; if (half || !done.length) return progCard(planned.date, ctx.dec, done).replace(/(<p class="tagline">.*?<\/p>)/s, (m) => m + (half ? '' : advice())); }
  if (done.length) {
    const w = done[0];
    return `<section class="sec act"><h2>C’est fait pour aujourd’hui</h2>
      <p class="tagline">${esc(w.title || 'Séance')}, ${w.minutes || '—'} min.</p>
      <a class="txt-btn" href="#/sport/historique">Voir l’historique ${icon('right')}</a></section>`;
  }
  if (paused('seances')) return ''; // l'encart de pause prend la place
  const back = away != null && away >= 4; const soft = back || lastWorkoutGap(ctx.workouts) >= 10; // longue coupure, même en pause : on propose plus court
  if (!planned && (!back || prog())) {
    return `<section class="sec act"><h2>${progSlot(today())?.off ? 'Pas de sport aujourd’hui' : 'Jour de repos'}</h2><p class="tagline">${progSlot(today())?.off ? 'C’est noté. Rien à rattraper.' : esc(restDayMessage())}</p>
      <div class="row wrap"><a class="btn secondary small" href="#/sport/marche">Aller marcher</a><a class="btn secondary small" href="#/sport/mes-seances">Choisir une séance</a><a class="btn secondary small" href="#/sport/activite">Noter une activité</a></div></section>`;
  }
  if (planned?.custom) {
    const s = planned.session;
    return `<section class="sec act"><h2>${esc(s.name)}</h2><p class="tagline">${plural(s.items.length, 'exercice', 'exercices')}, environ ${minutesOf(s.items)} min${soft && shortTimes(s.items).length ? '. Après une coupure, une version courte suffit pour reprendre' : ''}</p>${advice()}
      ${adv() && shortTimes(s.items).length ? `<button class="btn block" data-a="sesShort" data-id="${s.id}" data-m="${Math.max(10, Math.round(minutesOf(s.items) * adv().k))}">${icon('play')} Version allégée</button>` : `<button class="btn block" data-a="sesGo" data-id="${s.id}">${icon('play')} Commencer</button>`}<div class="row wrap" style="gap:0 var(--sp-4);margin-top:var(--sp-1)">${adv() && shortTimes(s.items).length ? `<button class="txt-btn" data-a="sesGo" data-id="${s.id}">Séance complète</button>` : shortTimes(s.items).length ? `<button class="txt-btn" data-a="sesShort" data-id="${s.id}">J’ai moins de temps</button>` : ''}<a class="txt-btn" href="#/sport/modele/${s.id}">Voir les exercices ${icon('right')}</a></div></section>`;
  }
  const w = planned || ctx.fallback;
  const lvl = wkLevel(w.id);
  const est = (f) => estimateMinutes(buildSession(w, f, { equipment: state.profile.equipment, injuries: state.profile.injuries, avoid: isAvoided, level: lvl }));
  const x = adv(); const f = format || (x ? (x.action === 'lighter' ? x.format : 'mini') : ctx.dec.choice !== 'plan' && ctx.dec.train.format !== 'full' ? ctx.dec.train.format : soft && ctx.dec.choice !== 'plan' ? 'mini' : 'full');
  return `<section class="sec act"><h2>${esc(w.name)}</h2>
    <p class="tagline">${esc(back ? comebackMessage(away) : w.tagline)}</p>${planned ? advice() : ''}
    <div class="dur" role="group" aria-label="Durée">${Object.values(FORMATS).map((x) => `<button data-a="format" data-v="${x.key}" aria-pressed="${f === x.key}"><b>${est(x.key)}<small> min</small></b>${x.label}</button>`).join('')}</div>
    <button class="btn block" data-a="start" data-w="${w.id}" data-f="${f}">${icon('play')} Commencer</button>
    <a class="txt-btn" href="#/sport/seance/${w.id}" style="margin-top:var(--sp-1)">Voir les exercices ${icon('right')}</a></section>`;
}

let mealsOpen = false;
function meals(dayPlan, day, slot) {
  const slots = ['breakfast', 'lunch', 'lunchDessert', 'snack', 'dinner', 'dinnerDessert'].filter((s) => dayPlan[s]);
  if (!slots.length) return '';
  const m = slot && dayPlan[slot]; const r = m && R[m.r];
  const lead = m ? `<div class="lead-meal"><a class="next-meal" href="#/nutrition${r ? `/recette/${r.id}` : ''}">
      <span class="t"><span class="eyebrow">${SLOTS[slot].long}</span><h3>${esc(r ? r.name : m.text || 'Libre')}</h3>
      ${r ? `<span class="subtle num">${m.leftover ? 'Restes à réchauffer' : r.dish ? 'Un de tes plats' : `${r.time} min de préparation`}</span>` : ''}</span>${r ? plate(r.id) : emptyPlate()}</a></div>` : '';
  const rest = slots.filter((s) => s !== slot); const left = rest.filter((s) => !day.meals?.[s]?.status).length;
  return sec(lead ? 'Prochain repas' : 'À table', `${lead}<div class="eat-acts">${m ? `<button class="btn soft" data-a="meal" data-slot="${slot}" aria-label="${esc(SLOTS[slot].long)} mangé">${icon('check')} Mangé</button>` : ''}<a class="btn secondary" href="#/nutrition/journal">${icon('plus')} Noter un aliment</a></div><details class="fold day-meals" ${mealsOpen || !lead ? 'open' : ''}><summary data-a="mealsOpen"><span>${lead ? 'Le reste de la journée' : 'Les repas du jour'}${left ? '' : ' <span class="subtle">tout est noté</span>'}</span>${icon('right', 'chev')}</summary><div class="lines">
    ${rest.map((s) => { const x = dayPlan[s]; const rr = R[x.r]; const on = day.meals?.[s]?.status; return `<div class="line ${on ? 'done' : ''}">
      ${rr ? plate(rr.id) : emptyPlate()}
      <a class="grow" href="#/nutrition${rr ? `/recette/${rr.id}` : ''}"><div class="subtle">${SLOTS[s].long}</div><div class="nm">${esc(rr ? rr.name : x.text || 'Libre')}</div></a>
      <button class="check ${on ? 'on' : ''}" data-a="meal" data-slot="${s}" aria-pressed="${!!on}" aria-label="${esc(SLOTS[s].long)} mangé">${icon('check')}</button></div>`; }).join('')}</div>
    <div class="row wrap acts">${r ? `<button class="txt-btn" data-a="outside" data-s="${slot}" >Finalement, je mange à l’extérieur</button>` : ''}
    <a class="txt-btn" href="#/nutrition/planb">Pas envie de cuisiner ? Le plan B ${icon('right')}</a></div></details>`, { link: '<a class="link" href="#/nutrition">La semaine</a>' });
}

const habits = (list, day) => `<div class="habits mini">${list.map((h) => { const on = !!day.habits?.[h.id]; return `<button class="hab" data-a="habit" data-id="${esc(h.id)}" aria-pressed="${on}"><span class="check ${on ? 'on' : ''}">${icon('check')}</span><span>${esc(h.label)}</span></button>`; }).join('')}</div>`;

export function weekStrip(workouts, ref = today()) {
  const t = today();
  return `<div class="week">${weekDays(ref).map((d) => {
    const run = plannedRun(d, workouts); const lift = plannedWorkout(d, state.profile); const pw = run ? { run: true, name: `Course : ${run.s.name}${lift ? `, et ${lift.name}` : ''}` } : lift; const done = workoutsOn(d, workouts).length > 0; const off = paused('seances', d);
    return `<div class="wd ${done ? 'done' : off ? 'off' : pw ? 'plan' : ''} ${d === t ? 'today' : ''}">${dayShort(d)}<i>${done ? icon('check') : off ? icon('pause') : pw ? (pw.run ? icon('sport') : pw.prog ? icon(pw.slot.fmt === 'video' ? 'play' : pw.type.icon) : pw.custom ? icon('dumbbell') : pw.id) : '·'}</i><span class="sr-only">${done ? 'séance faite' : off ? 'en pause' : pw ? pw.custom || pw.run ? `${esc(pw.name)}, prévue` : `séance ${pw.id} prévue` : 'repos'}</span></div>`;
  }).join('')}</div>`;
}

// Mois en cours : un rond par jour où quelque chose a bougé
export function monthGrid(workouts, mk = monthKey(today())) {
  const t = today(); const first = `${mk}-01`; const n = new Date(Number(mk.slice(0, 4)), Number(mk.slice(5)), 0).getDate();
  const did = new Set(workouts.filter((w) => monthKey(w.date) === mk).map((w) => w.date));
  return `<div class="month" role="img" aria-label="${esc(monthName(mk))} : ${plural(did.size, 'jour', 'jours')} avec une séance ou une activité">${'<span></span>'.repeat(weekday(first))}${Array.from({ length: n }, (_, i) => { const d = addDays(first, i); return `<i class="${did.has(d) ? 'on' : ''} ${d === t ? 'today' : ''} ${d > t ? 'next' : ''} ${!did.has(d) && paused('seances', d) ? 'off' : ''}">${i + 1}</i>`; }).join('')}</div>`;
}

// Ma semaine : les sept jours et la dernière petite victoire. Le détail est dans Progrès, « Bilans ».
function myWeek(days, workouts) {
  const wins = smallWins({ days, workouts, profile: state.profile, goals: state.weeklyGoals, habits: state.habits }, 1);
  return sec('Ma semaine', `${weekStrip(workouts)}${wins.length ? winList(wins) : ''}${milestone()}`, { link: '<a class="link" href="#/progres/semaine">Bilan</a>' });
}

function milestone() {
  const m = state.profile.milestone;
  if (!m || !m.date) return '';
  const n = diffDays(today(), m.date);
  if (n < 0) return '';
  return `<p class="mile"><b class="num">${n}</b><span>${n > 1 ? 'jours' : 'jour'} avant <strong>${esc(m.label || 'mon objectif')}</strong></span></p>`;
}

const saveNote = (days, workouts) => (backupDue(days, workouts) ? sec('Garde une copie de tes données', `<p class="muted">Elles ne sont que sur cet appareil. Une sauvegarde prend quelques secondes.</p>
  <div class="row wrap" style="margin-top:var(--sp-3)"><button class="btn small" data-a="backup">Sauvegarder</button><button class="btn secondary small" data-a="later">Plus tard</button></div>`) : '');

// Jour de suivi choisi dans « Mes préférences » : une invitation, qui disparaît dès qu'un ressenti est noté
const checkDay = (day) => (!(state.settings.trackDays || []).includes(parse(today()).getDay()) || paused('quotidien') || hasCheckin(day) ? '' : sec('Ton point de la semaine', `<p class="muted">Deux minutes pour noter comment tu te sens. Si ce n’est pas le moment, aucun souci.</p>
  <div class="row wrap" style="margin-top:var(--sp-3)"><a class="btn small" href="#/bien-etre">Faire le point</a>${state.settings.trackWeight && (state.profile.aims || []).includes('weight') ? '<a class="btn secondary small" href="#/progres/poids">Noter mon poids</a>' : ''}</div>`));

// Un seul message ponctuel à la fois, le plus utile d'abord : bilan de la semaine (dimanche et lundi), copie des données, point du jour, découvrir, prévoir.
const programNote = () => (prog() ? '' : `<a class="sec prog-in" href="#/programme"><span class="thumb coral">${icon('target')}</span><span class="grow"><b>${state.prog.draft ? 'Reprendre mon programme' : 'Crée ton programme'}</b><span class="subtle">Ton but, une durée réaliste et des séances prêtes, semaine après semaine.</span></span>${icon('right', 'chev')}</a>`);
const notice = (day, days, workouts) => weekCard(days, workouts) || saveNote(days, workouts) || checkDay(day) || guideCard() || programNote();

export default {
  title: 'Accueil',
  async render() {
    const t = today();
    const [day, days, workouts, plan] = await Promise.all([
      getDay(t), allDays(), allWorkouts(), getWeekPlan(t),
    ]);
    const p = state.profile;
    const planned = plannedWorkout(t, p);
    const done = workoutsOn(t, workouts);
    ctx = { day, days, workouts, plan, fallback: WK.A };
    ctx.dec = await syncRun(workouts, days); ctx.run = plannedRun(t, workouts);
    const away = daysAway(days, workouts);
    const way = state.settings.wayHome === false ? null : await journeyNow({ days, workouts });
    const real = plan.days[t] || {}; const dp = { ...awake(plan).days[t], ...Object.fromEntries(Object.entries(real).filter(([s]) => day.meals?.[s]?.status)) }; const slot = nextSlot(dp, day);
    const low = (day.checkin?.mood && day.checkin.mood <= 2) || (day.checkin?.energy && day.checkin.energy <= 2);
    const pose = done.length ? '@bravo' : low ? '@the' : paused('seances') ? '@the' : away != null && away >= 4 ? '@allez' : !planned && !ctx.run && moment() === 'nuit' ? '@zen' : '@salut'; // accueille, encourage ou se repose
    const hero = `<header class="home-top ${moment()} ${way ? 'duo' : ''}">
        ${landscape()}
        ${way ? `<div class="home-tree" aria-hidden="true">${tree(way)}</div>` : ''}<div class="home-fig" aria-hidden="true">${figure(pose, { live: true, box: '58 -4 92 150', bare: true, dark: moment() === 'nuit' })}</div>
        ${topbar()}
        <div class="ban-in"><p class="over">${esc(longDate(t))}</p>
          <h1>${greeting()}${p.firstName ? `,<br>${esc(p.firstName)}` : ''}</h1>
          <p class="lead">${summary(planned, done, dp, slot)}</p>${way ? rankPill(way) : ''}</div>
      </header>`;
    const act = `${resumeOuting('course', 'marche')}${now(`${pauseCard({ gap: lastWorkoutGap(workouts) })}${session(planned, done, away)}`, ctx.dec)}`;
    const mine = daySummary(planned || ctx.run, done, day, dp); const table = meals(dp, day, slot); const note = notice(day, days, workouts); const week = myWeek(days, workouts);
    // Grand écran : deux colonnes. L'ordre du code suit toujours l'ordre affiché, pour le clavier et la lecture à voix haute.
    return isWide() ? `<div class="home-cols"><div>${hero}${mine}${note}</div><div>${act}${table}${week}</div></div>`
      : `${hero}<div class="home-flow"><div>${act}</div><div>${mine}</div><div>${table}</div><div>${week}${note}</div></div>`;
  },

  actions: {
    ...guideActions,
    ...pauseActions, ...coachActions, ...progActions,
    runGo: (el) => goSession(Number(el.dataset.i), Number(el.dataset.slot)),
    sesShort: (el) => shortSheet(el.dataset.id, Number(el.dataset.m) || null),
    sesGo: (el) => startLive(state.sessions.find((s) => s.id === el.dataset.id)),
    habOpen(el) { habitsOpen = !el.parentElement.open; el.parentElement.open = habitsOpen; },
    mealsOpen(el) { mealsOpen = !el.parentElement.open; el.parentElement.open = mealsOpen; },
    moodOpen(el) { moodOpen = !el.parentElement.open; el.parentElement.open = moodOpen; },
    format(el) { format = el.dataset.v; app.refresh(); },
    start: (el) => { format = null; app.go(`seance/${el.dataset.w}/${el.dataset.f}`); },
    async water(el) {
      const d = Number(el.dataset.d);
      const goal = state.profile.waterGoalGlasses || 6;
      const day = await updateDay(today(), (x) => { x.water = Math.max(0, (x.water || 0) + d); });
      if (d > 0 && day.water === goal) toast('Objectif d’eau atteint', 'drop');
      app.refresh();
    },
    async mood(el) {
      const v = Number(el.dataset.v);
      await updateDay(today(), (x) => { x.checkin = { ...(x.checkin || {}), mood: v, at: Date.now() }; });
      moodOpen = false; toast('Humeur notée'); app.refresh();
    },
    async habit(el) {
      const id = el.dataset.id;
      await updateDay(today(), (x) => { x.habits = { ...(x.habits || {}), [id]: !x.habits?.[id] }; });
      app.refresh();
    },
    backup: () => backup({ after: () => app.refresh() }),
    async later() { await snoozeBackup(); app.refresh(); },
    outside: (el) => outsideSheet(today(), el.dataset.s),
    async meal(el) {
      const slot = el.dataset.slot;
      const m = ctx.plan.days[today()]?.[slot]; const r = m?.r; const text = m?.custom ? [m.text, m.note].filter(Boolean).join(' : ') : undefined;
      await updateDay(today(), (x) => {
        x.meals = { ...(x.meals || {}) };
        if (x.meals[slot]?.status) delete x.meals[slot];
        else x.meals[slot] = { ...eatenMeal(r), ...(text ? { text } : {}) };
      });
      app.refresh();
    },
  },
};
