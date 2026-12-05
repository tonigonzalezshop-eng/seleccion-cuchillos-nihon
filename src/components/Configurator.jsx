import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  knives, occasions, ritualItems, delivery, wrapItems, configurator as cfg, copy, gift, store, packDiscount, packBonus,
} from '../data/knivesCatalog.js';
import { findProduct, availableProducts, isKnife, sumPrices, formatPrice, productLink, isPack, packPrice } from '../utils.js';
import { useMode } from '../mode.js';
import Icon from './Icons.jsx';
import SectionTitle from './SectionTitle.jsx';
import { GiftIcon } from './Packaging.jsx';
import { DedicationCard, Name, ProductThumb, SetCollage, lcFirst } from './SetArt.jsx';

const ease = [0.22, 1, 0.36, 1];
const slide = {
  initial: (dir) => ({ opacity: 0, x: dir * 40 }),
  animate: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
  exit: (dir) => ({ opacity: 0, x: dir * -40, transition: { duration: 0.3, ease } }),
};

const SUMMARY = cfg.steps.length; // índice del resumen final
const EMPTY = { step: 0, occasion: '', to: '', message: '', from: '', knives: [], ritual: [], wrap: '' };

// La dedicatoria solo se ofrece si hay un canal para recibirla (store.contact).
export const dedicationOn = !!(store.contact?.whatsapp || store.contact?.email);
const ids = (list) => availableProducts(list).map((p) => p.id);

/* Convierte un pack (o una preselección) en el estado del configurador. */
function fromPrefill(p) {
  const all = ids(p.items || []);
  const k = all.filter((id) => isKnife(findProduct(id)));
  const wrap = all.find((id) => wrapItems.includes(id)) || '';
  return {
    ...EMPTY,
    occasion: occasions.some((o) => o.id === p.occasion) ? p.occasion : '',
    knives: k,
    ritual: all.filter((id) => !k.includes(id) && id !== wrap),
    wrap,
    step: Math.min(p.step ?? 0, SUMMARY),
  };
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(cfg.storageKey));
    if (saved && typeof saved === 'object') {
      return {
        ...EMPTY, ...saved,
        knives: ids(saved.knives), ritual: ids(saved.ritual), wrap: ids([saved.wrap])[0] || '',
      };
    }
  } catch { /* almacenamiento no disponible */ }
  return EMPTY;
}

export default function Configurator({ prefill }) {
  const [s, setS] = useState(() => (prefill ? fromPrefill(prefill) : load()));
  const [dir, setDir] = useState(1);
  const top = useRef(null);
  const update = (patch) => setS((v) => ({ ...v, ...patch }));

  useEffect(() => { if (prefill) { setDir(1); setS(fromPrefill(prefill)); } }, [prefill?.key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { try { localStorage.setItem(cfg.storageKey, JSON.stringify(s)); } catch { /* */ } }, [s]);

  const go = (step) => {
    setDir(step > s.step ? 1 : -1);
    update({ step });
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const reset = () => { setDir(-1); setS(EMPTY); };

  // Derivados
  const occ = occasions.find((o) => o.id === s.occasion);
  const products = availableProducts([...s.knives, ...s.ritual, s.wrap].filter(Boolean));
  const subtotal = sumPrices(products);
  const pack = isPack(products);
  const total = pack ? packPrice(subtotal) : subtotal;
  const set = { s, occ, products, subtotal, pack, total };

  const toggle = (key, id) =>
    update({ [key]: s[key].includes(id) ? s[key].filter((x) => x !== id) : [...s[key], id] });

  return (
    <section id="crea-tu-set" ref={top} className="relative scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle index="贈" title={copy.setTitle} />
        {packDiscount.enabled && (
          <p className="-mt-6 mb-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs text-gold-light">
            <Icon name="coin" className="h-4 w-4" />
            Desde {packDiscount.minItems} piezas tu set es un pack: −{packDiscount.percent} %
            {packBonus.enabled && <span>+ {packBonus.text.toLowerCase()} de regalo</span>}
          </p>
        )}
        <Stepper step={s.step} canJump={!!occ} onGo={go} />

        <div className="relative min-h-[420px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={s.step} custom={dir} variants={slide} initial="initial" animate="animate" exit="exit">
              {s.step === 0 && <OccasionStep s={s} occ={occ} update={update} />}
              {s.step === 1 && <KnifeStep s={s} toggle={toggle} />}
              {s.step === 2 && <RitualStep s={s} toggle={toggle} />}
              {s.step === 3 && <PresentationStep s={s} occ={occ} update={update} />}
              {s.step === SUMMARY && <Summary set={set} go={go} reset={reset} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {s.step < SUMMARY && (
          <div className="mt-12 flex items-center justify-between gap-3 border-t border-white/10 pt-6">
            <button onClick={() => go(s.step - 1)}
              className={`flex items-center gap-2 px-1 py-3 text-xs uppercase tracking-luxe text-ivory-dim transition hover:text-gold ${s.step === 0 ? 'invisible' : ''}`}>
              <Icon name="back" className="h-4 w-4" /> <span className="hidden sm:inline">Atrás</span>
            </button>
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-luxe text-ivory-dim">
                {products.length} {products.length === 1 ? 'pieza' : 'piezas'}
                {pack && <span className="text-gold"> · pack −{packDiscount.percent} %</span>}
              </p>
              {pack && <p className="text-xs text-ivory-dim line-through">{formatPrice(subtotal)}</p>}
              <motion.p key={total} initial={{ opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }}
                className="font-serif text-2xl text-ivory sm:text-3xl">{formatPrice(total)}</motion.p>
            </div>
            <button onClick={() => go(s.step + 1)} disabled={s.step === 0 && !occ}
              className="group inline-flex items-center gap-2 bg-gold px-4 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-sumi transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-30 sm:gap-3 sm:px-6 sm:text-xs sm:tracking-luxe">
              {s.step === SUMMARY - 1 ? 'Ver mi set' : 'Continuar'}
              <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Pasos -- */

function Stepper({ step, canJump, onGo }) {
  const all = [...cfg.steps, { id: 'resumen', kanji: '揃', label: 'Resumen' }];
  return (
    <div className="mx-auto mb-12 flex max-w-2xl items-start justify-between">
      {all.map((st, i) => {
        const done = i < step;
        const active = i === step;
        const enabled = i === 0 || canJump;
        return (
          <div key={st.id} className="flex flex-1 items-start last:flex-none">
            <button onClick={() => enabled && onGo(i)} disabled={!enabled} aria-current={active ? 'step' : undefined}
              className="group flex w-12 flex-col items-center gap-2 disabled:cursor-not-allowed sm:w-16">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full border font-jp text-sm transition-colors duration-300
                ${active ? 'border-gold bg-gold text-sumi' : done ? 'border-gold text-gold' : 'border-white/15 text-ivory-dim group-enabled:group-hover:border-gold/60'}`}>
                {done ? <Icon name="check" className="h-4 w-4" /> : st.kanji}
              </span>
              <span className={`text-[9px] uppercase tracking-widest sm:text-[10px] ${active ? 'text-ivory' : 'text-ivory-dim'}`}>{st.label}</span>
            </button>
            {i < all.length - 1 && (
              <span className="relative mt-[18px] h-px flex-1 bg-white/10">
                <motion.span className="absolute inset-0 origin-left bg-gold" animate={{ scaleX: done ? 1 : 0 }} transition={{ duration: 0.5, ease }} />
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function StepHeader({ index }) {
  const st = cfg.steps[index];
  return (
    <div className="mb-10 text-center">
      <p className="mb-3 text-xs uppercase tracking-luxe text-gold">
        Paso {index + 1} <span className="ml-2 font-jp tracking-normal text-ivory-dim">{st.kanji}</span>
      </p>
      <h3 className="font-serif text-3xl text-ivory sm:text-4xl">{st.question}</h3>
      {st.hint && <p className="mt-3 text-xs uppercase tracking-luxe text-ivory-dim">{st.hint}</p>}
    </div>
  );
}

/* Indicador circular de selección */
function Tick({ on, radio }) {
  return (
    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-300
      ${on ? 'border-gold bg-gold text-sumi' : 'border-white/30 bg-sumi/60 text-transparent'}`}>
      {radio ? <span className={`h-2 w-2 rounded-full ${on ? 'bg-sumi' : ''}`} /> : <Icon name="check" className="h-3.5 w-3.5" />}
    </span>
  );
}

const cardBase = 'group relative overflow-hidden rounded-sm border text-left transition-colors duration-300';
const cardState = (on) => (on ? 'border-gold bg-gold/10' : 'border-white/10 bg-sumi-800 hover:border-gold/60');

/* 1 · Motivo + dedicatoria */
function OccasionStep({ s, occ, update }) {
  return (
    <div>
      <StepHeader index={0} />
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {occasions.map((o, i) => {
          const on = s.occasion === o.id;
          return (
            <motion.button key={o.id} onClick={() => update({ occasion: o.id })} aria-pressed={on}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.08 * i + 0.1, duration: 0.5, ease } }}
              whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}
              className={`${cardBase} ${cardState(on)} flex items-center gap-4 px-5 py-4 sm:flex-col sm:px-4 sm:py-8 sm:text-center`}>
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <span className="pointer-events-none absolute -right-2 -top-4 select-none font-jp text-7xl text-white/[0.04]">{o.kanji}</span>
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 sm:h-14 sm:w-14
                ${on ? 'border-gold text-gold' : 'border-white/15 text-ivory-muted group-hover:border-gold/60 group-hover:text-gold'}`}>
                <Icon name={o.icon} className="h-6 w-6" />
              </span>
              <span className="flex flex-col sm:items-center sm:gap-2">
                <span className="font-serif text-xl text-ivory">{o.label}</span>
                <span className="text-xs text-ivory-dim">{o.hint}</span>
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {occ?.gift && dedicationOn && (
          <motion.div key="dedicatoria"
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease }} className="overflow-hidden">
            <div className="mx-auto mt-12 grid max-w-5xl items-center gap-10 md:grid-cols-2">
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-gold" />
                  <p className="text-xs uppercase tracking-luxe text-gold">Dedicatoria personalizada</p>
                </div>
                <Field label="Para" value={s.to} max={40} placeholder="Nombre de quien lo recibe" onChange={(to) => update({ to })} />
                <Field label="Mensaje" value={s.message} max={cfg.maxMessage} placeholder={occ.sample} area onChange={(message) => update({ message })} />
                <Field label="De" value={s.from} max={40} placeholder="Tu nombre" onChange={(from) => update({ from })} />
                <p className="text-[11px] text-ivory-dim">La tarjeta se actualiza mientras escribes</p>
              </div>
              <DedicationCard to={s.to} message={s.message} from={s.from} seal={occ.seal} sample={occ.sample} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, value, onChange, max, placeholder, area }) {
  const cls = 'mt-2 w-full rounded-sm border border-white/10 bg-sumi-800 px-4 py-3 font-serif text-lg text-ivory placeholder:text-ivory-dim/60 transition focus:border-gold focus:outline-none';
  return (
    <label className="block">
      <span className="flex items-baseline justify-between text-[10px] uppercase tracking-luxe text-ivory-dim">
        {label}
        {area && <span className="tracking-normal">{value.length}/{max}</span>}
      </span>
      {area ? (
        <textarea rows={3} maxLength={max} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={`${cls} resize-none`} />
      ) : (
        <input type="text" maxLength={max} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={cls} />
      )}
    </label>
  );
}

/* 2 · Hoja principal */
function KnifeStep({ s, toggle }) {
  const { goTo } = useMode();
  return (
    <div>
      <StepHeader index={1} />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {knives.filter((k) => !k.placeholder).map((k, i) => {
          const on = s.knives.includes(k.id);
          return (
            <motion.button key={k.id} onClick={() => toggle('knives', k.id)} aria-pressed={on}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.05 * i, duration: 0.5, ease } }}
              whileTap={{ scale: 0.98 }}
              className={`${cardBase} ${cardState(on)} flex flex-col`}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <ProductThumb product={k} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-2 top-2 rounded-full bg-sumi/80 px-2 py-0.5 font-jp text-[11px] text-gold backdrop-blur">{k.kanji}</span>
                <span className="absolute right-2 top-2"><Tick on={on} /></span>
              </div>
              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <p className="font-serif text-lg leading-tight text-ivory sm:text-xl"><Name>{k.name}</Name></p>
                <p className="mt-0.5 text-[11px] italic text-ivory-dim sm:text-xs">{k.tagline}</p>
                <ul className="mt-2 space-y-1">
                  {k.highlights.slice(0, 2).map((h) => (
                    <li key={h} className="flex items-start gap-1.5 text-[11px] leading-tight text-ivory-muted">
                      <Icon name="check" className="mt-px h-3 w-3 shrink-0 text-gold" /> {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <span className="font-serif text-xl text-ivory">{formatPrice(k.price)}</span>
                  <span className={`text-[10px] uppercase tracking-widest ${on ? 'text-gold' : 'text-ivory-dim'}`}>{on ? 'Elegido' : 'Elegir'}</span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
      <p className="mt-8 text-center text-xs text-ivory-dim">
        ¿No sabes cuál elegir?{' '}
        <button onClick={() => goTo('#test')} className="uppercase tracking-widest text-gold underline-offset-4 hover:underline">Haz el test</button>
      </p>
    </div>
  );
}

/* 3 · Ritual de cuidado */
function RitualStep({ s, toggle }) {
  const items = ritualItems.map(findProduct).filter(Boolean);
  return (
    <div>
      <StepHeader index={2} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {items.map((a, i) => {
          const soon = a.placeholder;
          const on = !soon && s.ritual.includes(a.id);
          return (
            <motion.button key={a.id} onClick={() => !soon && toggle('ritual', a.id)} disabled={soon} aria-pressed={on}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.05 * i, duration: 0.5, ease } }}
              whileTap={soon ? undefined : { scale: 0.98 }}
              className={`${cardBase} ${soon ? 'cursor-not-allowed border-dashed border-white/10 bg-sumi-800/50' : cardState(on)} flex items-stretch gap-4 p-3`}>
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-sm">
                <ProductThumb product={a} className={`h-full w-full text-2xl ${soon ? 'opacity-60' : ''}`} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-gold">
                  {a.kanji && <span className="font-jp">{a.kanji}</span>} {a.category}
                </p>
                <p className={`mt-1 font-serif text-lg leading-tight ${soon ? 'text-ivory-muted' : 'text-ivory'}`}>{a.name}</p>
                <p className="mt-1 text-xs leading-snug text-ivory-dim">{a.line}</p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  {soon ? (
                    <span className="rounded-full border border-gold/40 px-2 py-0.5 text-[10px] uppercase tracking-widest text-gold">Próximamente</span>
                  ) : (
                    <span className="font-serif text-xl text-ivory">{formatPrice(a.price)}</span>
                  )}
                  {!soon && <Tick on={on} />}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* 4 · Presentación (cómo llega) + furoshiki opcional */
function PresentationStep({ s, occ, update }) {
  const wraps = availableProducts(wrapItems);
  const hasKnife = s.knives.length > 0;
  const others = availableProducts([...s.ritual, s.wrap].filter(Boolean));
  const hasOthers = others.length > 0;
  return (
    <div>
      <StepHeader index={3} />
      <div className="mx-auto max-w-4xl space-y-4">
        {(hasKnife || !hasOthers) && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
            className="overflow-hidden rounded-sm border border-gold/30 bg-sumi-800">
            <div className="grid grid-cols-2 gap-px bg-gold/25">
              {delivery.knife.images.map((src) => (
                <img key={src} src={src} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover sm:aspect-[4/3]" />
              ))}
            </div>
            <div className="flex items-start gap-4 p-5">
              <span className="font-jp text-2xl text-gold">{delivery.knife.kanji}</span>
              <div>
                <p className="font-serif text-2xl leading-tight text-ivory">{delivery.knife.title}</p>
                <p className="mt-1 text-xs text-ivory-dim">{delivery.knife.line}</p>
              </div>
              <span className="ml-auto shrink-0 font-serif text-lg text-ivory-muted">Incluida</span>
            </div>
          </motion.div>
        )}
        {hasOthers && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6, ease }}
            className="rounded-sm border border-white/10 bg-sumi-800 p-5">
            <p className="text-[10px] uppercase tracking-luxe text-gold">{delivery.othersTitle}</p>
            <ul className="mt-3 divide-y divide-white/5">
              {others.map((a) => (
                <li key={a.id} className="flex items-center gap-3 py-2.5">
                  <ProductThumb product={a} className="h-11 w-11 shrink-0 rounded-sm" />
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-base leading-tight text-ivory sm:text-lg">{a.name}</p>
                    <p className="mt-0.5 text-xs text-ivory-dim">{a.packaging || delivery.othersDefault}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>

      {wraps.length > 0 && (
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="mb-2 flex items-center gap-4">
            <span className="h-px flex-1 bg-white/10" />
            <p className="text-center text-xs uppercase tracking-luxe text-ivory-muted">
              <span className="mr-2 font-jp tracking-normal text-gold">風呂敷</span>Elige tu furoshiki <span className="text-ivory-dim">· opcional</span>
            </p>
            <span className="h-px flex-1 bg-white/10" />
          </div>
          <p className="mb-5 text-center text-[11px] text-ivory-dim">
            {occ?.gift || !hasKnife ? `${delivery.wrapHint} · ` : ''}El pañuelo de regalo es uno al azar: si quieres un diseño concreto, añádelo aquí
          </p>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {wraps.map((w) => {
              const on = s.wrap === w.id;
              return (
                <button key={w.id} onClick={() => update({ wrap: on ? '' : w.id })} aria-pressed={on}
                  className={`${cardBase} ${cardState(on)} flex flex-col`}>
                  <div className="relative aspect-square overflow-hidden">
                    <ProductThumb product={w} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute right-2 top-2"><Tick on={on} /></span>
                  </div>
                  <div className="p-2 sm:p-3">
                    <p className="font-serif text-sm leading-tight text-ivory sm:text-base">{w.name.replace(/^Pañuelo NIHON\s*/, '')}</p>
                    <p className="mt-1 text-xs text-ivory-muted">+{formatPrice(w.price)}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {gift.enabled && (
        <p className="mx-auto mt-8 flex max-w-4xl items-center justify-center gap-2 text-center text-xs text-gold-light">
          <GiftIcon className="h-4 w-4 shrink-0" />
          Además, tu pedido incluye un {lcFirst(gift.short)} · valorado en {formatPrice(gift.value)}
        </p>
      )}
    </div>
  );
}

/* ----------------------------------------------------------- Resumen -- */

function Summary({ set, go, reset }) {
  const { s, occ, products, subtotal, pack, total } = set;
  const [copied, setCopied] = useState(false);
  const copyCode = async () => {
    try { await navigator.clipboard.writeText(packDiscount.code); } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: packDiscount.code });
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    setCopied(true); setTimeout(() => setCopied(false), 2200);
  };
  const [opened, setOpened] = useState([]);
  const next = products.find((p) => !opened.includes(p.id));
  const markOpened = (id) => setOpened((o) => (o.includes(id) ? o : [...o, id]));
  const hasKnife = s.knives.length > 0;
  const hasDedication = occ?.gift && dedicationOn;
  const wrote = !!(s.to || s.message || s.from);

  const message = () => [
    'Hola, os envío la dedicatoria para mi pedido en NihonyaStore.',
    '',
    `Para: ${s.to}`,
    s.message,
    `De: ${s.from}`,
    '',
    'Mi set:',
    ...products.map((p) => `• ${p.name}`),
    '',
    'Nombre del pedido: ',
  ].join('\n');
  const waLink = store.contact?.whatsapp && `https://wa.me/${store.contact.whatsapp}?text=${encodeURIComponent(message())}`;
  const mailLink = store.contact?.email
    && `mailto:${store.contact.email}?subject=${encodeURIComponent('Dedicatoria para mi pedido')}&body=${encodeURIComponent(message())}`;

  if (!products.length) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <p className="font-jp text-5xl text-white/10">空</p>
        <p className="mt-4 font-serif text-3xl text-ivory">Tu set está vacío</p>
        <p className="mt-2 text-sm text-ivory-dim">Elige al menos una hoja o un complemento</p>
        <button onClick={() => go(1)} className="mt-8 inline-flex items-center gap-3 bg-gold px-6 py-3.5 text-xs font-medium uppercase tracking-luxe text-sumi transition hover:bg-gold-light">
          Elegir hoja <Icon name="arrow" className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
      {/* Visual */}
      <div className="space-y-8">
        <div className="relative overflow-hidden rounded-sm border border-gold/30">
          <SetCollage products={products} className="aspect-[4/3]" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sumi via-sumi/80 to-transparent p-5 pt-16">
            <p className="text-[10px] uppercase tracking-luxe text-gold">{copy.setSummaryTitle}{occ ? ` · ${occ.label}` : ''}</p>
            <p className="mt-1 font-serif text-3xl text-ivory">
              {products.length} {products.length === 1 ? 'pieza' : 'piezas'}
            </p>
          </div>
        </div>
        {hasDedication && (
          <div>
            <DedicationCard to={s.to} message={s.message} from={s.from} seal={occ.seal} sample={occ.sample} />
            <button onClick={() => go(0)} className="mx-auto mt-4 flex items-center gap-2 text-[10px] uppercase tracking-luxe text-ivory-dim transition hover:text-gold">
              <Icon name="edit" className="h-3.5 w-3.5" /> {wrote ? 'Editar dedicatoria' : 'Escribir dedicatoria'}
            </button>
          </div>
        )}
      </div>

      {/* Ticket */}
      <div className="relative overflow-hidden rounded-sm border border-white/10 bg-gradient-to-br from-sumi-700 via-sumi-800 to-sumi p-5 sm:p-7 lg:sticky lg:top-24">
        <span className="pointer-events-none absolute -right-4 -top-8 select-none font-jp text-[140px] leading-none text-white/[0.03]">揃</span>
        <p className="text-xs uppercase tracking-luxe text-gold">Tu selección</p>

        <ul className="relative mt-4 divide-y divide-white/5">
          {products.map((p, i) => (
            <motion.li key={p.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.07 }}
              className="flex items-center gap-3 py-3">
              <ProductThumb product={p} className="h-12 w-12 shrink-0 rounded-sm text-lg" />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 font-serif text-base leading-tight text-ivory sm:text-lg">{p.name}</p>
                <p className="text-sm text-ivory-muted">{formatPrice(p.price)}</p>
              </div>
              <a href={productLink(p.url)} target={cfg.linkTarget} rel="noopener" onClick={() => markOpened(p.id)}
                className={`flex shrink-0 items-center gap-1.5 border px-3 py-2 text-[10px] uppercase tracking-widest transition
                  ${opened.includes(p.id) ? 'border-gold/40 text-gold' : 'border-white/15 text-ivory-muted hover:border-gold hover:text-gold'}`}>
                <Icon name={opened.includes(p.id) ? 'check' : 'bag'} className="h-3.5 w-3.5" />
                {opened.includes(p.id) ? 'Abierto' : 'Añadir'}
              </a>
            </motion.li>
          ))}
          {hasKnife && (
            <li className="flex items-center gap-3 py-3">
              <img src={delivery.knife.images[1] || delivery.knife.images[0]} alt="" className="h-12 w-12 shrink-0 rounded-sm object-cover" />
              <p className="min-w-0 flex-1 font-serif text-base leading-tight text-ivory sm:text-lg">Caja NIHON con furoshiki</p>
              <span className="text-sm text-ivory-muted">Incluida</span>
            </li>
          )}
          {pack && packBonus.enabled && (
            <li className="flex items-center gap-3 py-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-gold/30 text-gold">
                <Icon name="coin" className="h-5 w-5" />
              </span>
              <p className="min-w-0 flex-1 font-serif text-base text-ivory sm:text-lg">{packBonus.text}</p>
              <span className="text-sm text-gold">Regalo</span>
            </li>
          )}
          {gift.enabled && (
            <li className="flex items-center gap-3 py-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-gold/30 text-gold">
                <GiftIcon className="h-5 w-5" />
              </span>
              <p className="min-w-0 flex-1 font-serif text-base text-ivory sm:text-lg">{gift.short}</p>
              <span className="text-right text-sm">
                <span className="block text-gold">Regalo</span>
                <span className="text-[11px] text-ivory-dim line-through">{formatPrice(gift.value)}</span>
              </span>
            </li>
          )}
        </ul>

        {pack && (
          <div className="relative mt-2 space-y-1 border-t border-white/10 pt-4 text-sm">
            <p className="flex justify-between text-ivory-muted"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
            <p className="flex justify-between text-gold"><span>Descuento pack −{packDiscount.percent} %</span><span>−{formatPrice(Math.round((subtotal - total) * 100) / 100)}</span></p>
          </div>
        )}
        <div className={`relative flex items-end justify-between border-t border-gold/30 pt-5 ${pack ? 'mt-4' : 'mt-2'}`}>
          <span className="text-xs uppercase tracking-luxe text-ivory-dim">Total</span>
          <span className="font-serif text-4xl text-ivory sm:text-5xl">{formatPrice(total)}</span>
        </div>

        {pack && (
          <div className="relative mt-5 flex items-center gap-3 border border-dashed border-gold/50 bg-gold/5 p-3">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] uppercase tracking-luxe text-ivory-dim">Introduce al pagar el código</p>
              <p className="mt-0.5 font-serif text-2xl tracking-[0.12em] text-gold">{packDiscount.code}</p>
            </div>
            <button onClick={copyCode}
              className="flex shrink-0 items-center gap-1.5 border border-gold/50 px-3 py-2 text-[10px] uppercase tracking-widest text-gold transition hover:bg-gold hover:text-sumi">
              <Icon name={copied ? 'check' : 'copy'} className="h-3.5 w-3.5" /> {copied ? 'Copiado' : 'Copiar'}
            </button>
          </div>
        )}

        <div className="relative mt-6 space-y-3">
          {next ? (
            <a href={productLink(next.url)} target={cfg.linkTarget} rel="noopener" onClick={() => markOpened(next.id)}
              className="group flex w-full items-center justify-center gap-3 bg-gold px-4 py-4 text-xs font-medium uppercase tracking-[0.18em] text-sumi sm:tracking-luxe transition hover:bg-gold-light">
              <Icon name="bag" className="h-4 w-4" />
              {products.length === 1 ? 'Comprar en la tienda' : `Añadir pieza ${products.indexOf(next) + 1} de ${products.length}`}
              <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          ) : (
            <a href={store.baseUrl} target={cfg.linkTarget} rel="noopener"
              className="flex w-full items-center justify-center gap-3 border border-gold px-5 py-4 text-xs uppercase tracking-luxe text-gold transition hover:bg-gold hover:text-sumi">
              <Icon name="check" className="h-4 w-4" /> Todo listo · ir a la tienda
            </a>
          )}
          {products.length > 1 && (
            <p className="text-center text-[11px] text-ivory-dim">Cada pieza se abre en una pestaña nueva para añadirla a tu cesta</p>
          )}

          {hasDedication && wrote && (
            <div className="border-t border-white/5 pt-4">
              <p className="mb-3 text-center text-[11px] text-ivory-dim">{cfg.dedicationNote}</p>
              <div className={`grid gap-2 ${waLink && mailLink ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {waLink && (
                  <a href={waLink} target="_blank" rel="noopener"
                    className="flex items-center justify-center gap-2 border border-white/15 px-3 py-3.5 text-[11px] uppercase tracking-widest text-ivory-muted transition hover:border-gold hover:text-gold">
                    <Icon name="chat" className="h-4 w-4" /> WhatsApp
                  </a>
                )}
                {mailLink && (
                  <a href={mailLink} target="_blank" rel="noopener"
                    className="flex items-center justify-center gap-2 border border-white/15 px-3 py-3.5 text-[11px] uppercase tracking-widest text-ivory-muted transition hover:border-gold hover:text-gold">
                    <Icon name="mail" className="h-4 w-4" /> Email
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="relative mt-6 flex items-center justify-between border-t border-white/5 pt-4">
          <button onClick={() => go(1)} className="flex items-center gap-2 text-[10px] uppercase tracking-luxe text-ivory-dim transition hover:text-gold">
            <Icon name="edit" className="h-3.5 w-3.5" /> Editar set
          </button>
          <button onClick={reset} className="flex items-center gap-2 text-[10px] uppercase tracking-luxe text-ivory-dim transition hover:text-gold">
            <Icon name="restart" className="h-3.5 w-3.5" /> Empezar de nuevo
          </button>
        </div>
      </div>
    </div>
  );
}
