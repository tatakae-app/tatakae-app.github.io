// Équilibre d'une semaine de menus : ce qui revient trop souvent est écarté, jamais imposé.
// Repères souples pour les menus proposés d'office ; à la main, tout reste possible.
import { traits } from './library.js';
import { recipeNut } from './intake.js';
import { RECIPES, R } from '../data/recipes.js';
import { diffDays } from './dates.js';
import { isAsian } from '../data/cuisines.js';

// Budget courses ramené à une semaine et à une personne : 'petit' | 'moyen' | 'large'
export function budgetLevel(profile) {
  const b = profile.budget; const mode = b?.mode || 'month'; let w = null;
  if (mode === 'week') w = b?.week; else if (mode === 'month') w = b?.month ? b.month / 4.35 : null; else if (b?.custom?.amount && b.custom.from && b.custom.to) w = (b.custom.amount * 7) / Math.max(1, diffDays(b.custom.from, b.custom.to) + 1);
  if (!w) return 'moyen'; const per = w / Math.max(1, profile.people || 1);
  return per < 28 ? 'petit' : per <= 50 ? 'moyen' : 'large';
}
// Plats cuisinés dans la semaine, au plus. Viande en vraie portion : une semaine sur deux, sauf budget large.
export function limits(level, weekStart) {
  const odd = Math.round(diffDays('2026-01-05', weekStart) / 7) % 2 !== 0;
  return { meat: level === 'large' ? 2 : odd ? 1 : 0, deli: level === 'large' ? 3 : 2, trip: level === 'large' ? 2 : 1, cuisine: 2 };
}
const count = (list, k) => list.filter((r) => (k === 'cuisine' ? isAsian(r) : k === 'deli' ? traits(r).deli && !traits(r).meat : traits(r)[k])).length;
export const over = (list, lim) => Object.keys(lim).reduce((s, k) => s + Math.max(0, count(list, k) - lim[k]), 0);
// Les plats qui restent dans les repères ; s'il n'en reste aucun, tous conviennent
export function balanced(pool, cooked, lim) { const base = over(cooked, lim); const ok = pool.filter((r) => over([...cooked, r], lim) <= base); return ok.length ? ok : pool; }

// Une idée pour varier la semaine, à partir des menus prévus. Repères de Manger Bouger (Santé publique France, page lue le
// 30/12/2026) : légumes secs au moins deux fois par semaine, un féculent complet et cinq fruits et légumes par jour.
// Une seule idée, facultative, sans note ni score. Trop peu de repas connus : rien à dire. fit(recette) : goûts, régime, matériel, saison.
const WHOLE = ['pates-completes', 'pain-complet', 'avoine', 'quinoa'];
export function varietyIdea(plan, dates, fit = () => true) {
  const days = dates.map((d) => Object.values(plan.days?.[d] || {}).map((m) => R[m?.r]).filter(Boolean)); const meals = days.flat().filter((r) => r.kind.includes('meal')); if (meals.length < 8) return null;
  const pulse = meals.filter((r) => traits(r).pulse).length; const used = new Set(meals.map((r) => r.id)); const pick = (ok) => RECIPES.filter((r) => r.kind.includes('meal') && !r.off && !used.has(r.id) && ok(r) && fit(r)).sort((a, b) => a.time - b.time || a.id.localeCompare(b.id)).slice(0, 2);
  if (pulse < 2) { const l = pick((r) => traits(r).pulse && !traits(r).trip); if (l.length) return { id: 'pulse', recipes: l, text: `${pulse ? 'Un seul repas contient' : 'Aucun repas ne contient'} des légumes secs cette semaine. Lentilles, pois chiches ou haricots calent bien et coûtent peu. Si ça te tente :` }; }
  const full = days.filter((l) => l.length >= 2); const fv = full.length ? full.reduce((s, l) => s + l.reduce((n, r) => n + (recipeNut(r.id)?.fv || 0), 0), 0) / full.length : null;
  if (fv != null && fv < 280) return { id: 'fv', recipes: [], text: 'Tes menus contiennent assez peu de fruits et de légumes. Une crudité, une soupe ou un fruit en plus suffit : frais, surgelés ou en conserve, tout compte.' };
  if (days.filter((l) => l.some((r) => WHOLE.some((x) => traits(r).ids.has(x)))).length < 3) return { id: 'whole', recipes: pick((r) => WHOLE.some((x) => traits(r).ids.has(x)) && !traits(r).trip), text: 'Peu de céréales complètes cette semaine. Tu peux prendre du pain complet, ou des pâtes complètes à la place des pâtes habituelles : elles apportent plus de fibres. Regarde leur temps de cuisson, il change un peu.' };
  return null;
}
