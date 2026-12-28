// « Mon chemin » (onglet de Progrès) : le rang, le bonsaï qui grandit, ce qui le nourrit et les souvenirs.
// Aucun point n'est affiché d'emblée : le détail du calcul se lit en dépliant « Comment ça marche ».
import { state, saveSettings } from '../core/state.js';
import { today, shortDate } from '../core/dates.js';
import { RANKS, FAMILIES, DAY_MAX, WEEK_MAX, rankName, journeyNow, seenRank, souvenirs } from '../core/journey.js';
import { smallWins } from '../core/wins.js';
import { bonsai, crest } from '../art/bonsai.js';
import { landscape, moment, medal } from '../art/scenes.js';
import { figure } from '../art/figure.js';
import { phrase, forToday } from '../core/motivation.js';
import { daysAway, workoutsOn, plannedWorkout } from '../core/stats.js';
import { paused } from '../core/pause.js';
import { topbar, sec, dash, cell } from '../core/layout.js';
import { icon } from '../core/icons.js';
import { esc, bar, plural } from '../core/ui.js';
import { app } from '../app.js';

export const winList = (l) => `<div class="wins">${l.map((w) => `<div class="win"><span class="thumb ${{ record: 'coral', back: 'coral', count: 'sun', week: 'sun' }[w.kind] || 'sage'}">${icon(w.icon)}</span><p><b>${esc(w.text)}</b><br><span class="subtle">${esc(w.sub)}</span></p></div>`).join('')}</div>`;
// Rang en une pastille, sur l'accueil
export const rankPill = (j) => `<a class="rank-pill" href="#/progres/chemin">${crest(j.i)}<span class="grow"><b>${rankName(j.i)}</b>${j.fresh ? '<small>Nouveau rang</small>' : bar(j.progress)}</span>${icon('right', 'chev')}<span class="sr-only">Ouvrir Mon chemin</span></a>`;
export const tree = (j) => bonsai({ rank: j.i, progress: j.progress, share: j.share });

const FULL = 20; // jours sur quatre semaines : cinq par semaine remplissent la barre, le reste est libre
const souvenir = (s, i) => `<div class="badge ${s.date ? '' : 'off'}">${medal(icon(s.icon), i)}${esc(s.label)}${s.date ? `<span class="subtle">${esc(shortDate(s.date))}</span>` : '<span class="sr-only"> (à découvrir)</span>'}</div>`;

// Phrase japonaise, choisie selon la vraie journée (elle était sur l'accueil jusqu'au 28/12/2026)
const word = ({ days, workouts }) => { const t = today(); const done = workoutsOn(t, workouts)[0]; return phrase(...forToday({ away: daysAway(days, workouts), done, planned: !!plannedWorkout(t, state.profile), checkin: days.find((d) => d.id === t)?.checkin, paused: paused('seances') })); };

export async function journeyView(ctx, tabs) {
  const j = await journeyNow(ctx); const all = souvenirs(ctx); const got = all.filter((s) => s.date).sort((a, b) => b.date.localeCompare(a.date)); const later = all.filter((s) => !s.date);
  const now = smallWins({ days: ctx.days, workouts: ctx.workouts, profile: state.profile, goals: state.weeklyGoals, habits: state.habits }); const home = state.settings.wayHome !== false;
  if (j.fresh || j.first) await seenRank(j.i);
  const lead = j.fresh ? `<h2>${j.i === 5 ? 'Te voilà' : 'Tu deviens'} ${rankName(j.i).toLowerCase()}</h2><p class="tagline">${esc(RANKS[j.i][3])}. Ton arbre a changé de forme.</p>`
    : j.last ? '<h2>Le chemin continue</h2><p class="tagline">Tu as le dernier rang. Ton arbre reste là, avec tout ce que tu as construit.</p>'
      : `<div class="row between way-next"><h2>Vers ${rankName(j.next).toLowerCase()}</h2>${crest(j.next, true)}</div>`;
  const top = `<header class="home-top way ${moment()} ${j.fresh ? 'fresh' : ''}">${landscape()}${topbar()}
    <div class="ban-in"><div class="way-id">${crest(j.i)}<div><p class="over">Mon chemin</p><h1>${rankName(j.i)}</h1></div></div><p class="lead">${esc(RANKS[j.i][3])}.</p></div>
    <div class="way-me" aria-hidden="true">${figure('@moi', { box: '0 0 92 150' })}</div><div class="way-tree">${tree(j)}</div></header>`;
  return `${top}<div class="wrap">${tabs}${dash(
    cell(7, 12, [sec('', `${lead}${j.last ? '' : bar(j.progress)}<p class="muted way-note">${j.first ? 'Tout ce que tu avais déjà noté compte. ' : ''}Tout reste acquis, même après une pause.</p>`, { cls: 'act' }),
      sec('Ce qui le fait grandir', `<div class="fams">${FAMILIES.map(([k, name, ic, c, what]) => `<div style="--c:${c}"><span class="fi">${icon(ic)}</span><div class="grow"><div class="row between"><b>${name}</b><span class="subtle num">${plural(j.recent[k], 'jour', 'jours')}</span></div>${bar(j.recent[k] / FULL)}<p class="subtle">${what}</p></div></div>`).join('')}</div><p class="hint">Sur les quatre dernières semaines. Un jour de repos compte autant qu’un jour de sport.</p>`)]),
    cell(5, 12, [now.length ? sec('En ce moment', winList(now)) : '',
      sec('Les six rangs', `<ol class="ranks">${RANKS.map(([, , , mean], i) => `<li ${i === j.i ? 'aria-current="step"' : ''} class="${i > j.i ? 'next' : ''}">${crest(i, i > j.i)}<span class="grow"><b>${rankName(i)}</b><span class="subtle">${esc(mean)}</span></span>${i === j.i ? '<span class="here">Tu es ici</span>' : i < j.i ? icon('check') : ''}</li>`).join('')}</ol>`)]),
    cell(12, 12, sec('Petites victoires', `${got.length ? `<div class="badges">${got.map(souvenir).join('')}</div>` : '<p class="muted">Ta première séance, un retour après une pause, une habitude qui s’installe : chaque petit pas laissera un souvenir ici.</p>'}
      ${later.length ? `<details class="fold"><summary><span>À découvrir</span>${icon('right', 'chev')}</summary><div class="badges">${later.map(souvenir).join('')}</div></details>` : ''}`, { link: got.length ? `<span class="subtle num">${plural(got.length, 'souvenir', 'souvenirs')}</span>` : '' })),
    cell(12, 12, `<section class="sec quiet"><details class="fold way-how"><summary><span>Comment ça marche</span>${icon('right', 'chev')}</summary>
      <ul class="dots"><li>Chaque domaine vécu dans la journée donne un point, quelle que soit la quantité.</li><li>${DAY_MAX} points au plus par jour et ${WEEK_MAX} par semaine : en faire plus n’apporte rien de plus.</li><li>Le poids, les calories, les distances et les charges ne comptent jamais.</li><li>Rien ne baisse. Un jour vide, une pause ou une longue absence ne retirent rien.</li><li>Ton arbre fleurit au printemps.</li></ul>
      <p class="muted">Tu as ${plural(j.points, 'point', 'points')}.${j.last ? '' : ` ${rankName(j.next)} commence à ${RANKS[j.next][0]}.`}</p>
      <button class="btn secondary small" data-a="wayHome">${home ? 'Ne plus afficher sur l’accueil' : 'Afficher sur l’accueil'}</button></details></section>`),
    cell(12, 12, sec('', word(ctx), { cls: 'say' })),
  )}</div>`;
}
export const journeyActions = { async wayHome() { await saveSettings({ wayHome: state.settings.wayHome === false }); app.refresh(); } };
