import { motion } from 'framer-motion';
import { packaging, gift, copy } from '../data/knivesCatalog.js';
import SectionTitle from './SectionTitle.jsx';
import { formatPrice } from '../utils.js';

const ease = [0.22, 1, 0.36, 1];

export default function Packaging() {
  if (!packaging.length) return null;
  return (
    <section id="packaging" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle index="包" title={copy.packagingTitle} />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {packaging.map((p, i) => (
            <motion.figure
              key={p.image}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.12, duration: 0.8, ease }}
              className="group relative overflow-hidden rounded-sm border border-white/10"
            >
              <img src={p.image} alt={p.title} loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sumi via-sumi/80 to-transparent p-4 pt-12">
                <span className="text-[10px] uppercase tracking-luxe text-gold">0{i + 1}</span>
                <p className="mt-1 font-serif text-lg leading-tight text-ivory sm:text-xl">{p.title}</p>
                <p className="mt-0.5 text-xs text-ivory-muted">{p.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {gift.enabled && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="mx-auto mt-10 flex max-w-3xl items-center justify-center gap-4 rounded-2xl border border-gold/40 bg-gold/5 px-6 py-4 sm:rounded-full"
          >
            <GiftIcon className="h-7 w-7 shrink-0 text-gold" />
            <div className="text-left">
              <p className="font-serif text-lg leading-snug text-ivory sm:text-xl">
                {gift.long}{gift.value ? <> · <span className="text-gold-light">valorado en {formatPrice(gift.value)}</span></> : null}
              </p>
              {gift.detail && <p className="mt-0.5 text-xs text-ivory-muted">{gift.detail}</p>}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export function GiftIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="9" width="18" height="12" rx="1" />
      <path d="M3 13h18M12 9v12" />
      <path d="M12 9C10 5 6 5 7 8c.4 1 3 1 5 1zM12 9c2-4 6-4 5-1-.4 1-3 1-5 1z" />
    </svg>
  );
}
