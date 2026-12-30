// « C'est déjà fait » : enregistrer une séance après coup, sans la dérouler. Règles dans core/already.js.
import { addWorkout } from '../core/state.js';
import { today } from '../core/dates.js';
import { icon } from '../core/icons.js';
import { esc, openSheet, toast } from '../core/ui.js';
import { exo } from '../art/figure.js';
import { EX, ZONES } from '../data/exercises.js';
import { paramText } from '../core/training.js';
import { readMin, okDate, guessMin, pastLog } from '../core/already.js';
import { paramSheet } from './sessions.js';

const FEEL = [[1, 'Dur'], [2, 'Bien'], [3, 'En forme']];
// Durée et date, communes à toutes les séances. rows : contenu propre à la séance. save({ date, minutes, feeling })
export function alreadyForm({ title, guess, rows = () => '', actions = {}, canSave = () => true, save }) {
  const v = { min: guess ? String(guess) : '', date: today(), feeling: null }; let err = ''; let busy = false;
  const keep = () => { const m = document.getElementById('al-min'); if (m) { v.min = m.value; v.date = document.getElementById('al-date').value; } };
  const body = () => `<p class="muted">${esc(title)}</p>
    <div class="input-row"><div class="field"><label for="al-min">Durée (min)</label><input id="al-min" class="input num" inputmode="numeric" autocomplete="off" value="${esc(v.min)}" placeholder="Ex. 45"></div>
      <div class="field"><label for="al-date">Date</label><input id="al-date" class="input" type="date" max="${today()}" value="${esc(v.date)}"></div></div>
    ${guess ? '<p class="hint">Durée estimée d’après la séance. Mets la tienne si elle est différente.</p>' : ''}
    ${rows()}
    <h3 class="mini-h">Comment c’était ? <span class="subtle">(facultatif)</span></h3><div class="segmented">${FEEL.map(([k, l]) => `<button data-a="feel" data-v="${k}" aria-pressed="${v.feeling === k}">${l}</button>`).join('')}</div>
    <p class="ac-err" role="alert" ${err ? '' : 'hidden'}>${esc(err)}</p>
    <button class="btn block" style="margin-top:var(--sp-4)" data-a="save" ${canSave() ? '' : 'disabled'}>${icon('check')} Enregistrer la séance</button>`;
  const s = openSheet({ title: 'C’est déjà fait', body, actions: {
    ...Object.fromEntries(Object.entries(actions).map(([k, fn]) => [k, (el) => { keep(); return fn(el, () => s.update(body)); }])),
    feel: (el) => { keep(); const k = Number(el.dataset.v); v.feeling = v.feeling === k ? null : k; s.update(body); },
    save: async () => {
      keep(); const minutes = readMin(v.min); err = !minutes ? 'Indique la durée en minutes, par exemple 45.' : !okDate(v.date, today()) ? 'Choisis aujourd’hui ou un jour passé.' : '';
      if (err) { s.update(body); return; } if (busy) return; busy = true;
      try { await save({ minutes, date: v.date, feeling: v.feeling }); s.close(); toast('Séance enregistrée'); } catch (e) { busy = false; throw e; }
    },
  } });
}

// Séance composée d'exercices : chacun se décoche ou se corrige, sans modifier le modèle
export function alreadySheet(session, after) {
  const l = session.items.filter((i) => EX[i.ex]).map((i) => ({ on: true, i: { ...i } })); if (!l.length) return;
  const on = () => l.filter((x) => x.on).map((x) => x.i);
  alreadyForm({ title: session.name, guess: guessMin(on()), canSave: () => l.some((x) => x.on),
    rows: () => `<h3 class="mini-h">Ce que tu as fait</h3><div class="list">${l.map((x, k) => { const e = EX[x.i.ex]; return `<div class="list-item"><span class="thumb fg ${ZONES[e.zone].color}">${exo(e.id)}</span><button class="grow nm-btn" data-a="edit" data-k="${k}" ${x.on ? '' : 'disabled'} aria-label="Corriger ${esc(e.name)}"><span class="nm">${esc(e.name)}</span><br><span class="subtle num">${x.on ? paramText(x.i) : 'Pas fait'}</span></button><button class="check ${x.on ? 'on' : ''}" data-a="tick" data-k="${k}" aria-pressed="${x.on}" aria-label="${esc(e.name)} fait">${icon('check')}</button></div>`; }).join('')}</div><p class="hint">Touche un exercice pour corriger les séries ou la charge de ce jour-là.</p>`,
    actions: {
      tick: (el, redraw) => { const x = l[el.dataset.k]; x.on = !x.on; redraw(); },
      edit: (el, redraw) => paramSheet(l[el.dataset.k].i, (n) => { l[el.dataset.k].i = n; redraw(); }),
    },
    save: async (d) => { await addWorkout(pastLog(session, on(), d, EX)); await after?.(); } });
}
