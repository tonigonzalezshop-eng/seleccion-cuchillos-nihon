import { motion } from 'framer-motion';
import { copy, gift, packBonus, packs, store } from '../data/knivesCatalog.js';
import { availableProducts, formatPrice, isKnife, productLink, sumPrices } from '../utils.js';
import { useMode } from '../mode.js';
import Icon from './Icons.jsx';
import { GiftIcon } from './Packaging.jsx';
import { SetCollage, lcFirst } from './SetArt.jsx';

const ease = [0.22, 1, 0.36, 1];

/* Packs cerrados (bajo «Complementos»). Editables en knivesCatalog.js → packs */
export default function Packs() {
  const list = packs
    .map((p) => ({ ...p, products: availableProducts(p.items) }))
    .filter((p) => p.products.length > 1);
  if (!list.length) return null;

  return (
    <div id="packs" className="mt-20 scroll-mt-16">
      <div className="mb-3 flex items-center gap-4">
        <span className="h-px flex-1 bg-white/10" />
        <h3 className="flex items-center gap-3 font-serif text-2xl text-ivory sm:text-3xl">
          <span className="font-jp text-lg text-gold">揃</span> {copy.packsTitle}
        </h3>
        <span className="h-px flex-1 bg-white/10" />
      </div>
      <p className="mb-8 text-center text-xs uppercase tracking-luxe text-ivory-dim">{copy.packsHint}</p>
      <div className="grid gap-5 md:grid-cols-2">
        {list.map((p, i) => <PackCard key={p.id} pack={p} i={i} />)}
      </div>
    </div>
  );
}

function PackCard({ pack, i }) {
  const { openSet } = useMode();
  const sum = sumPrices(pack.products);
  const price = pack.price ?? sum;
  const hasKnife = pack.products.some(isKnife);
  const buy = () => openSet({ ...pack, step: 4 });
  const customise = () => openSet({ ...pack, step: 0 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: (i % 2) * 0.1, duration: 0.7, ease }}
      className="group relative flex flex-col overflow-hidden rounded-sm border border-gold/25 bg-gradient-to-br from-sumi-700 via-sumi-800 to-sumi transition-colors hover:border-gold/60"
    >
      <div className="relative">
        <SetCollage products={pack.products} className="aspect-[16/9]" />
        <span className="absolute left-3 top-3 rounded-full bg-sumi/85 px-3 py-1 text-[10px] uppercase tracking-widest text-gold backdrop-blur">
          {pack.products.length} piezas
        </span>
      </div>
      <span className="pointer-events-none absolute -right-3 bottom-16 select-none font-jp text-[150px] leading-none text-white/[0.03]">{pack.kanji}</span>

      <div className="relative flex flex-1 flex-col p-5 sm:p-7">
        <p className="font-jp text-sm text-gold">{pack.kanji}</p>
        <h4 className="mt-1 font-serif text-3xl leading-tight text-ivory">{pack.name}</h4>
        <p className="mt-1 font-serif text-lg italic text-ivory-muted">{pack.tagline}</p>

        <ul className="mt-5 space-y-2 border-t border-white/5 pt-4">
          {pack.products.map((pr) => (
            <li key={pr.id} className="flex items-baseline justify-between gap-4 text-sm">
              <span className="flex items-baseline gap-2 text-ivory-muted">
                <span className="h-px w-3 shrink-0 translate-y-[-3px] bg-gold" /> {pr.name}
              </span>
              <span className="shrink-0 text-ivory-dim">{formatPrice(pr.price)}</span>
            </li>
          ))}
        </ul>
        {packBonus.enabled && (
          <p className="mt-4 flex items-center gap-2 text-xs text-gold-light">
            <Icon name="coin" className="h-4 w-4 shrink-0" />
            <span>{packBonus.text}</span>
            <span className="font-jp text-gold/60">{packBonus.kanji}</span>
          </p>
        )}
        <p className={`${packBonus.enabled ? 'mt-2' : 'mt-4'} flex items-start gap-2 text-xs text-gold-light`}>
          <GiftIcon className="h-4 w-4 shrink-0" />
          <span>{hasKnife ? 'Cuchillo en Caja NIHON con furoshiki' : 'Cada pieza en su caja original'}{gift.enabled ? ` · ${lcFirst(gift.short)} incluido` : ''}</span>
        </p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-5 pt-7">
          <div>
            <p className="text-[10px] uppercase tracking-luxe text-ivory-dim">Precio conjunto</p>
            {price < sum && <p className="text-sm text-ivory-dim line-through">{formatPrice(sum)}</p>}
            <p className="font-serif text-4xl text-ivory">{formatPrice(price)}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {pack.url ? (
              <a href={productLink(pack.url)} target={store.linkTarget} rel="noopener"
                className="inline-flex items-center gap-2 bg-gold px-4 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-sumi transition hover:bg-gold-light">
                <Icon name="bag" className="h-4 w-4" /> Comprar pack
              </a>
            ) : (
              <button onClick={buy}
                className="inline-flex items-center gap-2 bg-gold px-4 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-sumi transition hover:bg-gold-light">
                <Icon name="bag" className="h-4 w-4" /> Comprar pack
              </button>
            )}
            <button onClick={customise}
              className="inline-flex items-center gap-2 border border-gold/50 px-4 py-3 text-[11px] uppercase tracking-[0.2em] text-gold transition hover:border-gold hover:bg-gold/10">
              <Icon name="edit" className="h-4 w-4" /> Personalizar
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
