// Sous-rubriques de chaque espace : une seule liste, reprise par le menu latéral.
import { state } from './state.js';

// Progrès : quatre rubriques (28/12/2026). [rubrique, nom, pages réunies]. Les anciennes adresses marchent toujours.
export const PROGRESS = () => [
  ['chemin', 'Mon chemin', []],
  ['semaine', 'Bilans', [['semaine', 'Semaine', 'Bilan de la semaine'], ['bilan', 'Mois', 'Bilan du mois'], ['tendances', 'Tendances', 'Tendances'], ['vue', 'Au total', 'Au total']]],
  ['mesures', 'Mesures', [['mesures', 'Mesures', 'Mesures'], ['photos', 'Photos', 'Photos'], ...(state.settings.trackWeight ? [['poids', 'Poids', 'Poids']] : [])]],
  ['habitudes', 'Habitudes', []],
];
export const progressHome = (tab) => PROGRESS().find(([k, , l]) => k === tab || l.some(([x]) => x === tab))?.[0] || 'chemin';
// Adresse à allumer dans le menu latéral
export const navPath = (path) => { const p = path.split('?')[0]; return /^progres(\/|$)/.test(p) ? `progres/${progressHome(p.split('/')[1])}` : p; };

// [adresse, nom, titre du groupe qui commence ici]. Les premières, sans titre, sont les accès principaux de l'espace.
export const subNav = (id) => ({
  programme: [['programme/semaine', 'Semaine'], ['programme/progres', 'Progression'], ['programme/nutrition', 'Assiette'], ['programme/reglages', 'Réglages']],
  sport: [['sport/mes-seances', 'Mes séances'], ['sport/historique', 'Mes activités'], ['parcours', 'Mes parcours'], ['sport/course', 'Courir'],
    ['sport/marche', 'Marcher', 'S’entraîner'], ['sport/calisthenie', 'Calisthénie'], ['sport/parcours', 'Apprendre'], ['sport/videos', 'Vidéos'], ['sport/exercices', 'Exercices'],
    ['sport/blessures', 'Blessures', 'Se ménager']],
  nutrition: [['nutrition/journal', 'Mon journal'], ['nutrition/planning', 'Mes menus'], ['nutrition/recettes', 'Mes recettes'], ['nutrition/courses', 'Mes courses'],
    ['nutrition/envies', 'J’ai envie de…', 'Cuisiner'], ['nutrition/plats', 'Mes plats'], ['nutrition/decouvrir', 'À découvrir'], ['nutrition/epicerie', 'Épicerie asiatique'],
    ['nutrition/budget', 'Mon budget', 'Courses et budget'], ['nutrition/achats', 'Mes achats'], ['nutrition/placards', 'Mes placards'], ['nutrition/depenses', 'Mes dépenses'],
    ['nutrition/besoins', 'Mes besoins', 'Mes repères'], ['nutrition/portions', 'Mes portions'], ['nutrition/complements', 'Mes compléments'], ['nutrition/aliments', 'Calculer un aliment'], ['nutrition/historique', 'Mes moyennes']],
  'bien-etre': [['bien-etre/comprendre', 'Comprendre mon corps'], ['bien-etre/soins', 'Body Wellness'], ['bien-etre/respirer', 'Respirer'], ['bien-etre/alertes', 'Quand consulter']],
  progres: PROGRESS().map(([k, l]) => [`progres/${k}`, l]),
}[id] || []);
