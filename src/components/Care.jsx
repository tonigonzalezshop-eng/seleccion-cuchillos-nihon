import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { careGuide, copy, accessories, store } from '../data/knivesCatalog.js';
import { formatPrice, productLink } from '../utils.js';
import Icon from './Icons.jsx';
import SectionTitle from './SectionTitle.jsx';
import Packs from './Packs.jsx';

// Los complementos provisionales (placeholder: true) no se muestran en la rejilla.
const shopAccessories = accessories.filter((a) => !a.placeholder);

const ease = [0.22, 1, 0.36, 1];

export default function Care() {
  const [open, setOpen] = useState(null);

  return (
    <section id="cuidado" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle index="三" title={copy.careTitle} hint={copy.careHint} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {careGuide.map((c, i) => (
            <CareCard key={c.id} c={c} i={i} active={open === c.id}
              onEnter={() => setOpen(c.id)} onLeave={() => setOpen(null)}
              onToggle={() => setOpen((o) => (o === c.id ? null : c.id))} />
          ))}
        </div>
        {shopAccessories.length > 0 && <Accessories />}
        <Packs />
      </div>
    </section>
  );
}

function CareCard({ c, i, active, onEnter, onLeave, onToggle }) {
  return (
    <motion.button
      type="button"
      aria-expanded={active}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onEnter()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && onLeave()}
      onClick={(e) => e.detail === 0 || e.nativeEvent.pointerType !== 'mouse' ? onToggle() : onEnter()}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: i * 0.1, duration: 0.7, ease }}
      className={`group relative flex h-[300px] flex-col overflow-hidden rounded-sm border p-6 text-left transition-colors duration-500
        ${active ? 'border-gold/60 bg-sumi-700' : 'border-white/10 bg-sumi-800'}`}
    >
      <span className="absolute right-4 top-3 font-jp text-5xl text-white/[0.06] transition-colors duration-500 group-hover:text-gold/20">{c.kanji}</span>
      <span className="text-[10px] uppercase tracking-luxe text-gold">0{i + 1}</span>

      <motion.div className="mt-4 flex h-24 items-center justify-start" animate={{ scale: active ? 0.8 : 1, x: active ? -8 : 0, y: active ? -10 : 0 }}
        transition={{ duration: 0.5, ease }} style={{ originX: 0 }}>
        <CareIcon type={c.icon} active={active} />
      </motion.div>

      <h3 className="mt-2 font-serif text-2xl text-ivory">{c.title}</h3>

      <div className="relative mt-3 flex-1">
        <AnimatePresence initial={false}>
          {active ? (
            <motion.ul key="tips" className="space-y-2"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.35 }}>
              {c.tips.map((t, j) => (
                <motion.li key={t} className="flex items-start gap-2 text-sm text-ivory-muted"
                  initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 * j + 0.1 }}>
                  <span className="mt-[7px] h-1 w-3 shrink-0 bg-gold" /> {t}
                </motion.li>
              ))}
            </motion.ul>
          ) : (
            <motion.span key="more" className="absolute bottom-0 left-0 flex items-center gap-2 text-[10px] uppercase tracking-luxe text-ivory-dim"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <span className="h-px w-6 bg-ivory-dim" /> Descubrir
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <span className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold transition-transform duration-700 ${active ? 'scale-x-100' : 'scale-x-0'}`} />
    </motion.button>
  );
}

/* Iconos animados de cuidado (64×64) */
function CareIcon({ type, active }) {
  const stroke = active ? '#C5A059' : '#B9B8B0';
  const common = { fill: 'none', stroke, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const loop = { repeat: Infinity, ease: 'easeInOut' };

  return (
    <svg viewBox="0 0 64 64" className="h-20 w-20 overflow-visible transition-colors" aria-hidden="true">
      {type === 'wash' && (
        <g {...common}>
          <path d="M14 14h22v6" /><path d="M36 20v2" />
          {[0, 1, 2].map((k) => (
            <motion.path key={k} d="M36 26c-1.6 2.4-2.4 3.8-2.4 4.9a2.4 2.4 0 0 0 4.8 0c0-1.1-.8-2.5-2.4-4.9z"
              animate={active ? { y: [0, 22], opacity: [0, 1, 0] } : { y: 0, opacity: k === 0 ? 1 : 0 }}
              transition={active ? { ...loop, duration: 1.2, delay: k * 0.4, ease: 'easeIn' } : { duration: 0.3 }} />
          ))}
          <path d="M10 54l36-6 8 2-36 6z" />
        </g>
      )}
      {type === 'dry' && (
        <g {...common}>
          <path d="M8 40l40-8 8 2-40 8z" />
          <motion.g animate={active ? { x: [-6, 26, -6] } : { x: 0 }} transition={active ? { ...loop, duration: 1.8 } : { duration: 0.4 }}>
            <path d="M12 24c4-4 10-4 14 0v14c-4-4-10-4-14 0z" fill={active ? 'rgba(197,160,89,.15)' : 'none'} />
          </motion.g>
          <motion.path d="M48 18l3-3M52 24h4M46 12v-4" animate={{ opacity: active ? [0, 1, 0] : 0 }} transition={{ ...loop, duration: 1.4 }} />
        </g>
      )}
      {type === 'board' && (
        <g {...common}>
          <rect x="6" y="40" width="52" height="14" rx="2" />
          <path d="M12 47h40" strokeOpacity=".4" />
          <motion.g animate={active ? { rotate: [0, -10, 0] } : { rotate: 0 }} style={{ originX: '50px', originY: '38px' }}
            transition={active ? { ...loop, duration: 1.4 } : { duration: 0.4 }}>
            <path d="M14 26h26c6 0 10 4 12 12H14z" />
            <path d="M4 28h10v8H4z" />
          </motion.g>
        </g>
      )}
      {type === 'stone' && (
        <g {...common}>
          <rect x="8" y="42" width="48" height="10" rx="1.5" />
          <path d="M8 47h48" strokeOpacity=".3" />
          <motion.g animate={active ? { x: [-8, 10, -8] } : { x: 0 }} transition={active ? { ...loop, duration: 1.3 } : { duration: 0.4 }}>
            <path d="M18 40l26-8 6 2-28 8z" />
            <path d="M44 32l10-3" />
          </motion.g>
          <motion.text x="42" y="20" fontSize="10" fill={stroke} stroke="none" fontFamily="Inter"
            animate={{ opacity: active ? 1 : 0 }}>15°</motion.text>
        </g>
      )}
    </svg>
  );
}

function Accessories() {
  const titleOf = (careId) => careGuide.find((c) => c.id === careId);
  return (
    <div id="complementos" className="mt-20">
      <div className="mb-8 flex items-center gap-4">
        <span className="h-px flex-1 bg-white/10" />
        <h3 className="font-serif text-2xl text-ivory sm:text-3xl">{copy.accessoriesTitle}</h3>
        <span className="h-px flex-1 bg-white/10" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shopAccessories.map((a, i) => {
          const g = titleOf(a.care);
          return (
            <motion.a
              key={a.id}
              href={productLink(a.url)}
              target={store.linkTarget}
              rel="noopener"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6, ease }}
              className="group flex flex-col overflow-hidden rounded-sm border border-white/10 bg-sumi-800 transition-colors hover:border-gold/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {a.image && (
                  <img src={a.image} alt={a.name} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                )}
                {(g || a.kanji) && (
                  <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-sumi/80 px-2.5 py-1 text-[10px] uppercase tracking-widest text-gold backdrop-blur">
                    <span className="font-jp">{a.kanji || g.kanji}</span> {a.category}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="font-serif text-xl leading-tight text-ivory">{a.name}</p>
                {a.note && <p className="mt-1 text-xs italic text-gold-light">{a.note}</p>}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {a.specs.map((sp) => (
                    <span key={sp} className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-ivory-muted">{sp}</span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="font-serif text-2xl text-ivory">{formatPrice(a.price)}</span>
                  <span className="flex items-center gap-2 text-[10px] uppercase tracking-luxe text-gold">
                    Ver <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}
