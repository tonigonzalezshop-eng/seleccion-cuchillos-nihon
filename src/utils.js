import { knives, store, scoring } from './data/knivesCatalog.js';

export const formatPrice = (value) =>
  new Intl.NumberFormat(store.locale, {
    style: 'currency',
    currency: store.currency,
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);

export const productLink = (url) => {
  if (!store.utm) return url;
  return url + (url.includes('?') ? '&' : '?') + store.utm;
};

/** Ordena el catálogo según las respuestas del test (mayor puntuación primero). */
export function rankKnives(answers) {
  return knives
    .map((k) => {
      let score = 0;
      if (k.match.use.includes(answers.use)) score += scoring.use * (k.match.use[0] === answers.use ? 1.25 : 1);
      if (k.match.feel.includes(answers.feel)) score += scoring.feel * (k.match.feel[0] === answers.feel ? 1.25 : 1);
      if (k.steelType === answers.care) score += scoring.care;
      return { knife: k, score };
    })
    .sort((a, b) => b.score - a.score || a.knife.price - b.knife.price)
    .map((r) => r.knife);
}

export function recommend(answers) {
  const ranked = rankKnives(answers);
  const best = ranked[0];
  const alt = ranked.find((k) => k.id !== best.id && k.type !== best.type) || ranked[1];
  return { best, alt };
}
