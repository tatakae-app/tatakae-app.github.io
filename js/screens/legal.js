// Mentions légales, confidentialité et conditions d'utilisation (30/12/2026). Décrit seulement ce que l'app fait vraiment :
// tout nouvel appel à un service extérieur, ou tout envoi de données, se déclare ici avant d'être publié.
import { banner, page, sec } from '../core/layout.js';
import { icon } from '../core/icons.js';
import { openSheet } from '../core/ui.js';
import { contactOn } from '../core/contact-key.js';

const UPDATED = '2 janvier 2027';
const ext = (u, n) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`;
const EDITOR = 'Eve'; const TIKTOK = '@_ylave_'; // choisis par l'éditrice (02/01/2027) : jamais de nom de famille, d'adresse postale ni d'e-mail
const KEEP = '3 mois'; // conservation des messages reçus par l'éditeur : un engagement, à tenir vraiment
const ask = '<a href="#/reglages/contact" data-legal-link>Avis et questions</a>'; const conf = '<a href="#/reglages/confidentialite" data-legal-link>Confidentialité</a>';
const p = (t) => `<p>${t}</p>`; const ul = (l) => `<ul class="dots">${l.map((x) => `<li>${x}</li>`).join('')}</ul>`;

export const LEGAL = {
  mentions: ['Mentions légales', 'Qui publie et qui héberge l’app', () => [
    ['Éditrice', `${ul([`Prénom : ${EDITOR}`, `Pseudo TikTok : ${ext(`https://www.tiktok.com/${TIKTOK}`, TIKTOK)}`, 'Statut : particulier, application gratuite et non commerciale', 'Directrice de la publication : l’éditrice elle-même'])}${p('TATAKAE ne vend rien et n’affiche aucune publicité.')}${p('TATAKAE est un projet indépendant, sans lien officiel avec les organismes, marques, magasins ou créateurs de vidéos cités dans l’app.')}${contactOn ? p(`Contact : page « ${ask} », dans les réglages, ou « Contact » sur la page d’arrivée.`) : ''}`],
    ['Hébergeur', `${p('GitHub, Inc. (service GitHub Pages)<br>88 Colin P. Kelly Jr. Street<br>San Francisco, CA 94107, États-Unis')}${p(ext('https://github.com', 'github.com'))}`],
    ['Propriété intellectuelle', `${p('Le nom, le logo, les textes, les programmes et les dessins propres à TATAKAE sont protégés. Tu peux les utiliser pour ton usage personnel ; les reproduire ou les diffuser à d’autres fins demande l’accord de l’éditrice. Les contenus d’autres auteurs restent soumis à leurs propres licences.')}${p('Aliments et prix : table Ciqual de l’Anses, Open Food Facts et Open Prices. Vidéos : leurs auteurs, sur YouTube. Démonstrations et cartes : voir les <a href="#/reglages/credits" data-legal-link>crédits</a>.')}`],
    ...(contactOn ? [['Signaler un contenu', `${p(`Si tu as des droits sur un contenu présent dans l’app (recette, texte, image, vidéo) et que tu penses qu’il y est utilisé sans autorisation, écris depuis « ${ask} », sujet « Signaler un contenu (droits d’auteur) », en indiquant :`)}${ul(['le contenu concerné et la page où il se trouve ;', 'le droit invoqué et la raison du signalement ;', 'ton adresse e-mail, pour recevoir une réponse et, si besoin, une demande de justificatif.'])}${p('Chaque signalement est examiné. Le contenu peut être retiré pendant cet examen, puis modifié ou retiré définitivement si la demande est fondée.')}`]] : []),
    ['Données personnelles', p(`Voir la page « ${conf} ».`)],
  ]],
  confidentialite: ['Confidentialité', 'Où vont tes données', () => [
    ['En bref', ul([`Tes données restent dans ton navigateur, sur ton appareil. L’éditrice ne les reçoit pas et ne peut pas les lire.${contactOn ? ' Seule exception : ce que tu écris toi-même dans « Avis et questions ».' : ''}`, 'Aucun outil de mesure d’audience, aucun cookie publicitaire, aucune revente.', 'Certaines fonctions contactent un service extérieur. La liste complète est plus bas.'])],
    ['Qui est responsable ?', p(`${EDITOR} (${TIKTOK} sur TikTok), éditrice de TATAKAE, présentée dans les <a href="#/reglages/mentions" data-legal-link>mentions légales</a>.${contactOn ? ` Pour toute question sur tes données, écris depuis « ${ask} », sujet « Mes données personnelles ». C’est possible même sans compte.` : ''}`)],
    ['Ce que l’app enregistre', `${p('Seulement ce que tu notes ou autorises, sur ton appareil :')}${ul([
      '<b>Ton profil</b> : prénom, âge, taille, objectifs, préférences, avatar et réglages.',
      '<b>Ton activité</b> : séances, courses, marches, trajets GPS, programme et progression.',
      '<b>Ton alimentation</b> : repas, recettes, listes de courses et budget.',
      '<b>Ton corps et ton bien-être</b> : mesures, photos, humeur, sommeil, cycle, blessures.',
    ])}${p('Une partie de ces informations concerne ta santé : elles sont facultatives et ne sont envoyées à personne. L’app garde aussi une copie de ses propres fichiers pour marcher hors ligne.')}`],
    ['Pourquoi ces données', `${ul(['Données sur ton appareil : faire fonctionner l’app et adapter ses conseils, par des calculs faits sur place. Rien d’autre.', ...(contactOn ? ['Message envoyé à l’éditrice : te répondre et améliorer l’app, parce que tu as choisi de l’écrire.'] : []), 'Données techniques chez l’hébergeur : afficher l’app et assurer sa sécurité.'])}${p('Tes données ne sont ni vendues, ni louées, ni utilisées pour de la publicité.')}`],
    ['Combien de temps', `${p('Les données de ton appareil restent jusqu’à ce que tu les effaces. Vider les données de navigation les efface aussi. Sur iPhone et iPad, Safari peut effacer celles d’un site resté plusieurs jours sans visite : installe l’app sur l’écran d’accueil et fais des sauvegardes.')}${contactOn ? p(`Les messages reçus par e-mail sont gardés ${KEEP} par l’éditrice, puis supprimés. Web3Forms garde sa propre copie plus longtemps (voir « Services extérieurs »).`) : ''}`],
    ['Ton compte', p('Le compte est local : ton adresse e-mail et des empreintes de ton mot de passe et de ton code de secours sont gardées sur cet appareil, sans être envoyées. L’adresse sert seulement d’identifiant : aucun e-mail ne t’est envoyé. Le mot de passe protège l’ouverture de l’app, mais il ne chiffre pas les données. Une personne qui a accès à ton appareil pourrait les lire.')],
    ['Sauvegardes et appareils', p('Il n’y a pas de synchronisation : un compte créé sur ton ordinateur n’apparaît pas sur ton téléphone. Pour retrouver tes données ailleurs, utilise une sauvegarde. C’est un fichier que tu crées et ranges toi-même. Il n’est pas chiffré : garde-le dans un endroit sûr et ne le partage pas.')],
    ['Services extérieurs', `${p('Comme pour tout site, le service contacté reçoit ton adresse IP et des informations techniques sur ton navigateur.')}${ul([
      `<b>GitHub Pages</b>, à l’ouverture de l’app et pour ses mises à jour. GitHub enregistre l’adresse IP des visites pour la sécurité. ${ext('https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement', 'Sa politique')}`,
      `<b>YouTube (Google)</b>, dans les pages de vidéos pour les miniatures, quand tu lances une vidéo ou quand tu ajoutes la tienne. À la lecture, Google peut utiliser des traceurs selon ses propres règles. ${ext('https://policies.google.com/privacy', 'Sa politique')}`,
      `<b>Open Food Facts</b>, quand tu lances une recherche en ligne : le mot ou le code-barres est envoyé. ${ext('https://world.openfoodfacts.org/privacy', 'Sa politique')}`,
      `<b>OpenFreeMap</b>, quand une carte s’affiche : la zone regardée est demandée. ${ext('https://openfreemap.org/privacy/', 'Sa politique')}`,
      `<b>IGN, Géoplateforme</b>, quand tu cherches un lieu ou crées un parcours : ta recherche ou les points du parcours sont envoyés. Le tracé d’une sortie n’est envoyé que si tu demandes son altitude. ${ext('https://geoservices.ign.fr', 'Son site')}`,
      ...(contactOn ? [`<b>Web3Forms</b>, seulement si tu envoies un message depuis « Avis et questions » : le sujet, la note, le message et, si tu la donnes, ton adresse e-mail. Il les transmet par e-mail à l’éditrice et en garde une copie, trois ans par défaut, avec ton adresse IP. ${ext('https://web3forms.com/privacy', 'Sa politique')}`] : []),
      '<b>Liens vers d’autres sites</b> (sources, vidéos, crédits) : rien ne leur est envoyé tant que tu ne les ouvres pas. Leurs propres règles s’appliquent ensuite.',
    ])}${p('Certains de ces services, comme GitHub et Google, peuvent traiter ces informations hors de l’Union européenne.')}`],
    ['Position GPS', p('Elle n’est lue qu’avec ton autorisation, pendant une sortie ou quand tu demandes à te situer sur la carte. Les trajets sont gardés sur ton appareil et s’effacent avec la sortie.')],
    ['Cookies et stockage', p('L’app ne dépose pas de cookie. Elle utilise le stockage de ton navigateur, indispensable pour garder tes données et marcher hors ligne. C’est pourquoi aucun bandeau de consentement ne s’affiche. Seule exception possible : les traceurs de Google quand tu lances une vidéo.')],
    ['Tes droits', `${p('Tu as un droit d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité. Pour les données de ton appareil, tu l’exerces toi-même :')}${ul(['Consulter et corriger : directement dans l’app.', 'Récupérer : Réglages, « Mes données », puis « Sauvegarder ».', 'Effacer : Réglages, « Mes données », puis « Effacer toutes mes données ».'])}${p(`Comme l’éditrice ne détient pas tes données, elle ne peut ni les retrouver ni les restaurer. ${contactOn ? 'Pour un message envoyé, écris depuis « Avis et questions », sujet « Mes données personnelles ». ' : ''}Pour les services extérieurs, adresse-toi à eux. Tu peux aussi faire une réclamation auprès de la ${ext('https://www.cnil.fr/fr/plaintes', 'CNIL')}.`)}`],
    ['Sécurité', p('L’app est servie en connexion chiffrée (HTTPS) et ton mot de passe n’est jamais gardé en clair. Mais tes données sont aussi protégées que ton appareil : verrouille-le, et évite de les laisser sur un ordinateur partagé.')],
  ]],
  conditions: ['Conditions d’utilisation', 'Ce que l’app fait, et ses limites', () => [
    ['L’app', p('TATAKAE est gratuite et aide à suivre le sport, les repas et le bien-être. L’utiliser, c’est accepter ces conditions. Tu peux arrêter à tout moment et effacer tes données.')],
    ['Ton compte', p('Il est créé et enregistré sur ton appareil uniquement. Tu es responsable de ton mot de passe, de ton code de secours, de l’accès à ton appareil et de tes sauvegardes.')],
    ['Ta santé d’abord', `${p('Les conseils, calories, allures et prévisions sont des repères généraux et des estimations. L’app n’est pas un dispositif médical : elle ne pose aucun diagnostic et ne remplace ni un médecin, ni un kiné, ni un diététicien, ni un coach diplômé.')}${p('Les contenus sont préparés avec soin et citent leurs sources quand c’est utile, mais ils peuvent contenir des erreurs. Ils n’ont pas été validés par un professionnel de santé.')}${p('Demande un avis médical avant de commencer en cas de maladie, de blessure, de grossesse, de trouble alimentaire ou de doute. Arrête en cas de douleur, de malaise ou d’essoufflement inhabituel. En urgence, appelle le 15 ou le 112.')}${p('Le suivi du cycle n’est pas un moyen de contraception.')}`],
    ['Allergies et prix', p('Vérifie toujours les étiquettes : l’app ne peut pas garantir l’absence d’un allergène. Les prix sont des estimations datées, ceux du magasin font foi.')],
    ['Tes données', p('Elles n’existent que sur ton appareil. Fais des sauvegardes régulières : en cas de perte de l’appareil ou d’effacement du navigateur, personne ne peut les récupérer pour toi.')],
    ['Tes contenus', p('Tes photos, plats, séances et notes t’appartiennent. TATAKAE ne les publie pas et ne revendique aucun droit dessus. Si tu ajoutes une recette ou une vidéo trouvée ailleurs, elle reste l’œuvre de son auteur : garde-la pour ton usage personnel.')],
    ...(contactOn ? [['Écrire à l’éditrice', p(`« ${ask} » sert à poser une question, donner un avis ou signaler un problème. N’y écris pas d’informations sensibles, comme ta santé ou un mot de passe. Les messages abusifs ne reçoivent pas de réponse.`)]] : []),
    ['Mineurs', p('Si tu as moins de 18 ans, utilise l’app avec l’accord d’un parent ou de la personne responsable de toi.')],
    ['Disponibilité', p('L’app est fournie gratuitement, telle quelle, sans garantie d’être toujours disponible. Elle peut évoluer, être interrompue ou contenir des erreurs.')],
    ['Responsabilité', p('Dans les limites prévues par la loi, l’éditrice n’est pas responsable de la perte de données enregistrées sur ton appareil, de l’usage fait des conseils de l’app, ni du contenu des sites et services extérieurs. Rien ici ne limite les droits que la loi te garantit.')],
    ['Modification des conditions', p('Ces conditions peuvent être mises à jour. La date de la dernière mise à jour figure en bas de la page.')],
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
