// Avis et questions (02/01/2027) : le message part vers Web3Forms, qui le transmet par e-mail.
// L'app ne connaît qu'une clé de réception, publique par nature, jamais l'adresse. (FormSubmit, utilisé par Campus Droit,
// n'existe plus : domaine disparu, constaté le 02/01/2027.) Sans clé dans js/core/contact-key.js, tout reste masqué. Rien ne part sans toucher « Envoyer »,
// et aucune donnée de l'app n'est jointe au message.
import { banner, page } from '../core/layout.js';
import { esc, openSheet } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { KEY } from '../core/contact-key.js';

export const SUBJECTS = ['Question', 'Avis', 'Problème technique', 'Idée', 'Erreur dans un conseil ou une recette', 'Mes données personnelles', 'Signaler un contenu (droits d’auteur)'];
export const LIMIT = { min: 5, max: 1500 };
const blank = () => ({ sujet: SUBJECTS[0], note: '', message: '', email: '', miel: '' });
let d = blank(); let sent = null; let msg = ''; let busy = false; // le texte tapé reste là si l'envoi échoue ou si la page se redessine

// Le contenu envoyé, et rien d'autre
export function payload(v) {
  const email = v.email.trim();
  return { access_key: KEY, subject: `TATAKAE : ${v.sujet}`, from_name: 'TATAKAE', Sujet: v.sujet, ...(v.note ? { Note: v.note } : {}), Message: v.message.trim(), ...(email ? { email } : { Réponse: 'Adresse non indiquée' }) };
}
export function problem(v) {
  if (v.message.trim().length < LIMIT.min) return 'Écris ton message avant de l’envoyer.';
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) return 'Cette adresse e-mail n’est pas complète. Corrige-la, ou laisse la case vide.';
  return '';
}

const opts = (l, on) => l.map(([v, t]) => `<option value="${v}"${v === on ? ' selected' : ''}>${t}</option>`).join('');
const form = () => `<div class="contact">
    <div class="field"><label for="ct-s">Sujet</label><select id="ct-s" class="input" data-c="ctSet" data-k="sujet">${opts(SUBJECTS.map((s) => [s, s]), d.sujet)}</select></div>
    <div class="field"><label for="ct-n">Note de l’app (facultatif)</label><select id="ct-n" class="input" data-c="ctSet" data-k="note">${opts([['', 'Sans note'], ...[5, 4, 3, 2, 1].map((n) => [`${n} sur 5`, `${n} sur 5`])], d.note)}</select></div>
    <div class="field"><label for="ct-m">Message</label><textarea id="ct-m" class="input" rows="6" maxlength="${LIMIT.max}" data-c="ctSet" data-live data-k="message">${esc(d.message)}</textarea><span class="hint">N’y mets ni mot de passe, ni information de santé.</span></div>
    <div class="field"><label for="ct-e">Ton adresse e-mail (facultatif)</label><input id="ct-e" class="input" type="email" autocomplete="email" autocapitalize="off" value="${esc(d.email)}" data-c="ctSet" data-live data-k="email"><span class="hint">Seulement si tu veux une réponse.</span></div>
    <div class="ct-trap" aria-hidden="true"><input tabindex="-1" autocomplete="off" data-c="ctSet" data-live data-k="miel"></div>
    <div role="alert">${msg ? `<p class="note coral"><span>${esc(msg)}</span></p>` : ''}</div>
    <button class="btn block" data-a="ctSend"${busy ? ' aria-disabled="true"' : ''}>${busy ? 'Envoi en cours…' : 'Envoyer'}</button>
    <p class="hint">Ton message est transmis par e-mail à la personne qui gère l’app, grâce au service Web3Forms. Personne d’autre ne le voit dans l’app, et aucune de tes données n’y est jointe.</p></div>`;
const done = () => `<div class="contact" role="status"><p class="note sage">${icon('check')}<span><b>Message envoyé. Merci !</b><br>${sent.email ? `Une réponse pourra t’être envoyée à ${esc(sent.email)}.` : 'Tu n’as pas laissé d’adresse, tu ne recevras donc pas de réponse.'}</span></p><button class="btn secondary block" data-a="ctAgain">Écrire un autre message</button></div>`;
const body = () => `<div data-contact>${sent ? done() : form()}</div>`;
const redraw = () => document.querySelectorAll('[data-contact]').forEach((el) => { el.innerHTML = sent ? done() : form(); });

async function post(v) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), 25000);
  try {
    const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', signal: c.signal, credentials: 'omit', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload(v)) });
    const j = await r.json(); return r.ok && String(j.success) === 'true';
  } catch { return false; } finally { clearTimeout(t); } // pas de réseau, délai dépassé ou réponse illisible
}

export const contactChanges = { ctSet(el) { d[el.dataset.k] = el.value; } };
export const contactActions = {
  async ctSend() {
    if (busy) return; msg = problem(d); if (msg) { redraw(); return; }
    if (d.miel) { msg = 'Le message n’est pas parti. Recharge la page, puis réessaie.'; redraw(); return; } // case invisible remplie : un robot
    const v = { ...d }; busy = true; redraw();
    const ok = await post(v); busy = false;
    if (ok) { sent = { email: v.email.trim() }; d = blank(); } else msg = 'Le message n’est pas parti. Ton texte est toujours là : vérifie ta connexion, puis touche de nouveau « Envoyer ».';
    redraw();
  },
  ctAgain() { sent = null; msg = ''; redraw(); },
};
export function contactView() { if (!busy) { sent = null; msg = ''; } return page(banner({ tone: 'plain', back: 'reglages', title: 'Avis et questions', sub: 'Une question, une idée, un problème ? Écris-moi.' }), `<section class="sec">${body()}</section>`, 'narrow'); }
// Lisible aussi avant de créer un compte, depuis la page d'arrivée
export function contactSheet() { if (!busy) { sent = null; msg = ''; } return openSheet({ title: 'Avis et questions', body, actions: { ...contactActions }, changes: { ...contactChanges } }); }
