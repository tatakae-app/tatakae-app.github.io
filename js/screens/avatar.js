// Mon avatar : un des deux personnages, sa peau, ses cheveux. Aperçu immédiat, enregistré à chaque toucher.
// Rangé dans les réglages (settings.avatar), sans lien avec le profil physique ni la santé.
import { SKINS, HAIRS, CUTS, OUTFITS, COLORS, DEFAULT_AVATAR, getAvatar } from '../art/avatar.js';
import { person } from '../art/person.js';
import { exo } from '../art/figure.js';
import { topbar, edge } from '../core/layout.js';
import { state, saveSettings } from '../core/state.js';
import { toast } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { app } from '../app.js';

const group = (title, cls, inner, value = '') => `<section class="sec" role="group" aria-label="${title}"><h2 class="av-h">${title}${value ? `<small>${value}</small>` : ''}</h2><div class="${cls}">${inner}</div></section>`;
const tile = (v, label) => { const a = getAvatar(); return `<button class="av-tile" data-a="avSet" data-k="body" data-v="${v}" aria-pressed="${a.body === v}">${person({ avatar: { ...a, body: v }, box: '0 0 84 152' })}<span>${label}</span></button>`; };
const dot = (k, v, label, c1, c2 = c1) => `<button class="av-dot" data-a="avSet" data-k="${k}" data-v="${v}" aria-pressed="${getAvatar()[k] === v}" aria-label="${label}" title="${label}"><svg viewBox="0 0 40 40" aria-hidden="true">${c1 === c2 ? `<circle cx="20" cy="20" r="16" fill="${c1}"/>` : `<path d="M20 4a16 16 0 0 0 0 32Z" fill="${c1}"/><path d="M20 4a16 16 0 0 1 0 32Z" fill="${c2}"/>`}</svg></button>`;
const dots = (key, list, two) => Object.entries(list).map(([v, x]) => dot(key, v, x[0], x[1], two ? x[2] : x[1])).join('');
const chips = (key, list) => `<div class="chips wrap">${Object.entries(list).map(([v, l]) => `<button class="chip" data-a="avSet" data-k="${key}" data-v="${v}" aria-pressed="${getAvatar()[key] === v}">${l}</button>`).join('')}</div>`;

// Les trois choix, réutilisés par la mise en route (js/screens/onboarding.js)
export function avatarParts() {
  const a = getAvatar();
  return { perso: group('Personnage', 'av-tiles two', tile('f', 'Fille') + tile('m', 'Garçon')), teint: group('Teint', 'av-dots', dots('skin', SKINS), SKINS[a.skin][0]), cheveux: group('Couleur des cheveux', 'av-dots', dots('hair', HAIRS), HAIRS[a.hair][0]) };
}
let open3d = false;
export function avatarView() {
  return `<div class="av"><header class="stage av-stage">${topbar({ back: 'reglages' })}
      <div class="av-pair">${person({ box: '0 0 92 150' })}</div>${edge}</header>
    <div class="wrap"><h1 style="margin-top:var(--sp-4)">Mon avatar</h1><p class="muted" style="margin-top:var(--sp-3)">Il t’accompagne dans toute l’app. Chaque choix est enregistré tout de suite.</p>
      ${Object.values(avatarParts()).join('\n      ')}
      <section class="sec"><details class="fold" ${open3d ? 'open' : ''}><summary data-a="avFold"><span>Démonstrations 3D des exercices</span>${icon('right', 'chev')}</summary>
        <p class="muted">Elles reprennent le teint et la couleur des cheveux. Leur coiffure et leur tenue se règlent ici.</p><div class="av-3d">${exo('goblet-squat', { live: true })}</div>
        <h3 class="av-h">Coiffure</h3>${chips('cut', CUTS)}<h3 class="av-h">Tenue</h3>${chips('outfit', OUTFITS)}<h3 class="av-h">Couleurs de la tenue</h3><div class="av-dots">${dots('color', COLORS, true)}</div></details></section>
      <section class="sec"><a class="list-item" href="#/coach/reglage"><span class="thumb sage">${icon('settings')}</span><span class="grow"><span class="nm">Adapter le coach à mon corps</span><br><span class="subtle">Sexe, cycle, niveau. L’apparence, elle, ne change aucun conseil.</span></span>${icon('right', 'chev')}</a></section>
      <button class="txt-btn" data-a="avReset" style="margin-top:var(--sp-4)">Revenir à l’apparence de départ</button></div></div>`;
}

export const avatarActions = {
  avFold(el) { open3d = !el.parentElement.open; el.parentElement.open = open3d; },
  async avSet(el) {
    const { k, v } = el.dataset;
    await saveSettings({ avatar: { ...getAvatar(), [k]: v } });
    if (k === 'body' && !state.profile.physio?.at) toast('Et pour des conseils adaptés ?', 'settings', { label: 'Régler le coach', run: () => app.go('coach/reglage') });
    await app.refresh(); document.querySelector(`[data-k="${k}"][data-v="${v}"]`)?.focus({ preventScroll: true });
  },
  async avReset() { const before = state.settings.avatar; await saveSettings({ avatar: { ...DEFAULT_AVATAR } }); if (before) toast('Apparence de départ remise'); app.refresh(); },
};
