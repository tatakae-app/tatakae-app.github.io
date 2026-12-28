// Apparence choisie dans « Mon avatar ». Rien ici ne vient du profil physique ni de la santé.
// Personnage (body), peau et cheveux : communs aux deux personnages 2D (person.js) et aux démonstrations 3D.
// Coiffure, tenue et couleurs : démonstrations 3D des exercices seulement.

export const SKINS = { s1: ['Porcelaine', '#F6D3BC'], s2: ['Clair', '#EDBE9C'], s3: ['Doré', '#DDA57E'], s4: ['Ambré', '#C08560'], s5: ['Brun', '#96603F'], s6: ['Ébène', '#6B422E'] };
export const HAIRS = { noir: ['Noir', '#2B1D20'], brun: ['Brun', '#4B2E25'], chatain: ['Châtain', '#7F5134'], auburn: ['Auburn', '#A3472A'], blond: ['Blond', '#DDAF62'], gris: ['Argent', '#B4ABA3'], prune: ['Prune', '#7B3F55'] };
export const CUTS = { chignon: 'Chignon', queue: 'Queue de cheval', carre: 'Carré', long: 'Longs', tresse: 'Tresse', boucles: 'Boucles', court: 'Courts', rase: 'Très courts' };
export const OUTFITS = { tee: 'T-shirt et legging', tank: 'Débardeur et short', long: 'Manches longues et jogging', sport: 'T-shirt et short' };
// [nom, haut, bas]
export const COLORS = {
  vermillon: ['Vermillon', '#D8472A', '#4A2A2B'], sable: ['Sable', '#EBC78F', '#7A4431'], rose: ['Rose poudré', '#E3A79C', '#6E3442'], tendre: ['Vert tendre', '#A3B17E', '#49553D'],
  indigo: ['Indigo', '#52688F', '#2C3650'], prune: ['Prune', '#8A4256', '#D9B08A'], orange: ['Orange brûlé', '#E58A45', '#3E4A58'], ivoire: ['Ivoire', '#FBEBCF', '#8E4A35'],
};
export const DEFAULT_AVATAR = { body: 'f', skin: 's3', cut: 'chignon', hair: 'noir', outfit: 'tee', color: 'vermillon' };
const LISTS = { body: { f: 1, m: 1 }, skin: SKINS, cut: CUTS, hair: HAIRS, outfit: OUTFITS, color: COLORS };

let current = DEFAULT_AVATAR;
// Une valeur inconnue (ancienne sauvegarde, fichier modifié) reprend l'apparence par défaut
export const cleanAvatar = (a) => Object.fromEntries(Object.keys(DEFAULT_AVATAR).map((k) => [k, a && Object.hasOwn(LISTS[k], a[k]) ? a[k] : DEFAULT_AVATAR[k]]));
export function setAvatar(a) { current = cleanAvatar(a); }
export const getAvatar = () => current;
