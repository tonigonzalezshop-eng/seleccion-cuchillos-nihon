import { knives, accessories, store, scoring, packDiscount } from './data/knivesCatalog.js';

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

/* ----------------------------------------------------- Sets y packs -- */
const byId = Object.fromEntries([...knives, ...accessories].map((p) => [p.id, p]));

/** Devuelve el producto (cuchillo o complemento) con ese id, o undefined. */
export const findProduct = (id) => byId[id];

/** Productos disponibles de una lista de ids (ignora ids inexistentes y provisionales). */
export const availableProducts = (ids = []) =>
  ids.map(findProduct).filter((p) => p && !p.placeholder);

export const isKnife = (p) => knives.includes(p);

export const sumPrices = (products) =>
  Math.round(products.reduce((t, p) => t + (p.price || 0), 0) * 100) / 100;

/* Un set es un pack cuando tiene minItems piezas o más. */
export const isPack = (products) => products.length >= packDiscount.minItems;
/* El descuento de pack (pedido por WhatsApp) solo se ofrece si está activado. */
export const offersPackDiscount = (products) => packDiscount.enabled && isPack(products);
