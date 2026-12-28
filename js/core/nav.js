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

export const subNav = (id) => ({
  programme: [['programme/semaine', 'Semaine'], ['programme/progres', 'Progression'], ['programme/nutrition', 'Assiette'], ['programme/reglages', 'Réglages']],
  sport: [['sport/mes-seances', 'Mes séances'], ['sport/course', 'Courir'], ['parcours', 'Mes parcours'], ['sport/calisthenie', 'Calisthénie'], ['sport/parcours', 'Apprendre'], ['sport/videos', 'Vidéos'], ['sport/exercices', 'Exercices'], ['sport/marche', 'Marcher'], ['sport/blessures', 'Blessures'], ['sport/historique', 'Historique']],
  nutrition: [['nutrition/journal', 'Suivi alimentaire'], ['nutrition/historique', 'Historique'], ['nutrition/aliments', 'Calculer un aliment'], ['nutrition/plats', 'Mes plats'], ['nutrition/envies', 'J’ai envie de…'], ['nutrition/planning', 'Planning'], ['nutrition/recettes', 'Recettes'], ['nutrition/decouvrir', 'À découvrir'], ['nutrition/courses', 'Courses'], ['nutrition/budget', 'Préparer mon mois'], ['nutrition/achats', 'Mes achats'], ['nutrition/epicerie', 'Épicerie asiatique'], ['nutrition/depenses', 'Dépenses'], ['nutrition/besoins', 'Besoins'], ['nutrition/portions', 'Portions'], ['nutrition/complements', 'Compléments']],
  'bien-etre': [['bien-etre/comprendre', 'Comprendre mon corps'], ['bien-etre/soins', 'Body Wellness'], ['bien-etre/respirer', 'Respirer'], ['bien-etre/alertes', 'Quand consulter']],
  progres: PROGRESS().map(([k, l]) => [`progres/${k}`, l]),
}[id] || []);
