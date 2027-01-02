// Mentions légales, confidentialité et conditions d'utilisation (30/12/2026). Décrit seulement ce que l'app fait vraiment :
// tout nouvel appel à un service extérieur, ou tout envoi de données, se déclare ici avant d'être publié.
import { banner, page, sec } from '../core/layout.js';
import { icon } from '../core/icons.js';
import { openSheet } from '../core/ui.js';
import { contactOn } from '../core/contact-key.js';

const UPDATED = '30 décembre 2026'; // à changer avec l'activation du contact
const ext = (u, n) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`;
const p = (t) => `<p>${t}</p>`; const ul = (l) => `<ul class="dots">${l.map((x) => `<li>${x}</li>`).join('')}</ul>`;

export const LEGAL = {
  mentions: ['Mentions légales', 'Qui publie et qui héberge l’app', () => [
    ['Éditeur', `${p('TATAKAE est une application personnelle et gratuite, publiée par un particulier, à titre non professionnel. Elle ne vend rien et n’affiche aucune publicité.')}${p('Comme le permet l’article 1-1 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique, l’éditeur a choisi de ne pas publier son identité. L’hébergeur est indiqué ci-dessous.')}${contactOn ? p('Contact : page « Avis et questions », dans les réglages et sur la page d’arrivée.') : ''}`],
    ['Hébergeur', `${p('GitHub, Inc. (service GitHub Pages)<br>88 Colin P. Kelly Jr. Street<br>San Francisco, CA 94107, États-Unis')}${p(ext('https://github.com', 'github.com'))}`],
    ['Propriété intellectuelle', `${p('Le nom, le logo, les textes et les dessins propres à TATAKAE ne peuvent pas être repris sans accord. Les contenus d’autres auteurs restent soumis à leurs propres licences.')}${p('Aliments et prix : table Ciqual de l’Anses, Open Food Facts et Open Prices. Vidéos : leurs auteurs, sur YouTube. Démonstrations et cartes : voir les <a href="#/reglages/credits" data-legal-link>crédits</a>.')}`],
  ]],
  confidentialite: ['Confidentialité', 'Où vont tes données', () => [
    ['En bref', ul([`Tes données restent dans ton navigateur, sur ton appareil. L’éditeur ne les reçoit pas et ne peut pas les lire.${contactOn ? ' Seule exception : ce que tu écris toi-même dans « Avis et questions ».' : ''}`, 'Aucun outil de mesure d’audience, aucun cookie publicitaire, aucune revente.', 'Certaines fonctions contactent un service extérieur. La liste complète est plus bas.'])],
    ['Ce que l’app enregistre', `${p('Seulement ce que tu notes ou autorises : profil, séances, repas, courses, mesures, photos, humeur, sommeil, cycle, blessures, trajets GPS. Une partie concerne ta santé : tout est facultatif.')}${p('Ces informations servent uniquement à faire fonctionner l’app sur ton appareil. Elles y restent jusqu’à ce que tu les effaces, ou que tu supprimes les données du site dans ton navigateur.')}`],
    ['Ton compte', p('Le compte est local : ton adresse e-mail et une empreinte de ton mot de passe sont gardées sur cet appareil, sans être envoyées. Le mot de passe protège l’ouverture de l’app, mais il ne chiffre pas les données. Une personne qui a accès à ton appareil pourrait les lire.')],
    ['Tes sauvegardes', p('Une sauvegarde est un fichier que tu crées et ranges toi-même. Il n’est pas chiffré : garde-le dans un endroit sûr et ne le partage pas.')],
    ['Services extérieurs', `${p('Comme pour tout site, le service contacté reçoit ton adresse IP et des informations techniques sur ton navigateur.')}${ul([
      `<b>GitHub Pages</b>, à l’ouverture de l’app et pour ses mises à jour. GitHub enregistre l’adresse IP des visites pour la sécurité. ${ext('https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement', 'Sa politique')}`,
      `<b>YouTube (Google)</b>, dans les pages de vidéos pour les miniatures, quand tu lances une vidéo ou quand tu ajoutes la tienne. À la lecture, Google peut utiliser des traceurs selon ses propres règles. ${ext('https://policies.google.com/privacy', 'Sa politique')}`,
      `<b>Open Food Facts</b>, quand tu lances une recherche en ligne : le mot ou le code-barres est envoyé. ${ext('https://world.openfoodfacts.org/privacy', 'Sa politique')}`,
      `<b>OpenFreeMap</b>, quand une carte s’affiche : la zone regardée est demandée. ${ext('https://openfreemap.org/privacy/', 'Sa politique')}`,
      `<b>IGN, Géoplateforme</b>, quand tu cherches un lieu ou crées un parcours : ta recherche ou les points du parcours sont envoyés. Le tracé d’une sortie n’est envoyé que si tu demandes son altitude. ${ext('https://geoservices.ign.fr', 'Son site')}`,
      ...(contactOn ? [`<b>Web3Forms</b>, seulement si tu envoies un message depuis « Avis et questions » : le sujet, la note, le message et, si tu la donnes, ton adresse e-mail. Il les transmet par e-mail à l’éditeur et en garde une copie, trois ans par défaut, avec ton adresse IP. ${ext('https://web3forms.com/privacy', 'Sa politique')}`] : []),
    ])}${p('Certains de ces services, comme GitHub et Google, peuvent traiter ces informations hors de l’Union européenne.')}`],
    ['Position GPS', p('Elle n’est lue qu’avec ton autorisation, pendant une sortie ou quand tu demandes à te situer sur la carte. Les trajets sont gardés sur ton appareil et s’effacent avec la sortie.')],
    ['Cookies et stockage', p('L’app ne dépose pas de cookie. Elle utilise le stockage de ton navigateur, indispensable pour garder tes données et marcher hors ligne.')],
    ['Tes droits', `${ul(['Consulter et corriger : directement dans l’app.', 'Récupérer : Réglages, « Mes données », puis « Sauvegarder ».', 'Effacer : Réglages, « Mes données », puis « Effacer toutes mes données ».'])}${p(`Comme l’éditeur ne détient pas tes données, il ne peut ni les retrouver ni les restaurer. ${contactOn ? 'Pour un message envoyé, écris depuis « Avis et questions », sujet « Mes données personnelles ». ' : ''}Pour les services extérieurs, adresse-toi à eux. Tu peux aussi faire une réclamation auprès de la ${ext('https://www.cnil.fr/fr/plaintes', 'CNIL')}.`)}`],
  ]],
  conditions: ['Conditions d’utilisation', 'Ce que l’app fait, et ses limites', () => [
    ['L’app', p('TATAKAE est gratuite et aide à suivre le sport, les repas et le bien-être. L’utiliser, c’est accepter ces conditions. Tu peux arrêter à tout moment et effacer tes données.')],
    ['Ta santé d’abord', `${p('Les conseils, calories, allures et prévisions sont des repères généraux et des estimations. L’app n’est pas un dispositif médical : elle ne pose aucun diagnostic et ne remplace ni un médecin, ni un kiné, ni un diététicien, ni un coach diplômé.')}${p('Demande un avis médical avant de commencer en cas de maladie, de blessure, de grossesse, de trouble alimentaire ou de doute. Arrête en cas de douleur, de malaise ou d’essoufflement inhabituel. En urgence, appelle le 15 ou le 112.')}${p('Le suivi du cycle n’est pas un moyen de contraception.')}`],
    ['Allergies et prix', p('Vérifie toujours les étiquettes : l’app ne peut pas garantir l’absence d’un allergène. Les prix sont des estimations datées, ceux du magasin font foi.')],
    ['Tes données', p('Elles n’existent que sur ton appareil. Fais des sauvegardes régulières : en cas de perte de l’appareil ou d’effacement du navigateur, personne ne peut les récupérer pour toi.')],
    ['Mineurs', p('Si tu as moins de 18 ans, utilise l’app avec l’accord d’un parent ou de la personne responsable de toi.')],
    ['Fonctionnement', p('L’app est fournie telle quelle. Elle peut évoluer, contenir des erreurs ou être indisponible. Les services extérieurs suivent leurs propres conditions. Rien ici ne limite les droits que la loi te garantit.')],
    ['Droit applicable', p('Ces conditions suivent le droit français.')],
  ]],
};
const parts = (id) => LEGAL[id][2]().map(([t, b]) => [t, b]); const date = `<p class="hint">Mis à jour le ${UPDATED}.</p>`;

export function legalView(id) {
  const [title, sub] = LEGAL[id];
  return page(banner({ tone: 'plain', back: 'reglages/apropos', title, sub }), `<div class="legal">${parts(id).map(([t, b]) => sec(t, b)).join('')}
    ${sec('À lire aussi', `<div class="list">${Object.entries(LEGAL).filter(([k]) => k !== id).map(([k, [t, s]]) => `<a class="list-item" href="#/reglages/${k}"><span class="grow"><span class="nm">${t}</span><br><span class="subtle">${s}</span></span>${icon('right', 'chev')}</a>`).join('')}</div>`)}${date}</div>`, 'narrow');
}
// Lisibles avant même de créer un compte : depuis la page d'arrivée, dans une feuille
export const legalSheet = (id) => openSheet({ title: LEGAL[id][0], wide: true, body: `<div class="legal">${parts(id).map(([t, b]) => `<h3 class="mini-h">${t}</h3>${b.replace(/<a [^>]*data-legal-link>(.*?)<\/a>/g, '$1')}`).join('')}${date}</div>` });
export const legalLinks = () => `<p class="legal-links">${Object.entries({ mentions: 'Mentions légales', confidentialite: 'Confidentialité', conditions: 'Conditions', ...(contactOn ? { contact: 'Contact' } : {}) }).map(([k, l]) => `<button class="txt-btn" data-a="acLegal" data-v="${k}">${l}</button>`).join('')}</p>`;
