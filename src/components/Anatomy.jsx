import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { anatomy, anatomyOrder, copy } from '../data/knivesCatalog.js';
import Blade, { BLADES } from './Blade.jsx';
import SectionTitle from './SectionTitle.jsx';

const ease = [0.22, 1, 0.36, 1];

export default function Anatomy() {
  const [current, setCurrent] = useState(anatomyOrder[0]);
  const a = anatomy[current];

  return (
    <section id="anatomia" className="relative border-y border-white/5 bg-sumi-800/40 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5">
        <SectionTitle index="二" title={copy.anatomyTitle} />

        {/* Selector */}
        <div role="tablist" className="mx-auto mb-12 grid max-w-2xl rounded-full border border-white/10 bg-sumi p-1"
          style={{ gridTemplateColumns: `repeat(${anatomyOrder.length}, minmax(0, 1fr))` }}>
          {anatomyOrder.map((key) => (
            <button key={key} role="tab" aria-selected={current === key} onClick={() => setCurrent(key)}
              className="relative rounded-full py-2.5 text-[10px] uppercase tracking-wide sm:text-sm sm:tracking-widest">
              {current === key && (
                <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <span className={`relative transition-colors ${current === key ? 'text-sumi' : 'text-ivory-muted hover:text-ivory'}`}>
                {anatomy[key].label}
              </span>
            </button>
          ))}
        </div>

        {/* Silueta técnica */}
        <div className="relative mx-auto max-w-4xl">
          <Grid />
          <AnimatePresence mode="wait">
            <motion.div key={current} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="relative">
              <span className="pointer-events-none absolute -top-6 left-0 select-none font-jp text-6xl text-white/[0.05] sm:text-8xl">{a.kanji}</span>
              <Blade type={current} markers className="relative w-full" />
              <p className="mt-2 text-center text-[11px] uppercase tracking-luxe text-ivory-dim">{a.length}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Fichas técnicas */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <Spec n="1" label="Punta" value={a.tip} k={current}><TipMini type={current} /></Spec>
          <Spec n="2" label="Filo" value={a.curve} k={current}><EdgeMini type={current} /></Spec>
          <Spec label="Ángulo" value={`${a.angle}° por lado`} k={current}><AngleMini angle={a.angle} /></Spec>
          <Spec label="Movimiento" value={a.motionLabel} k={current}><MotionMini motion={a.motion} type={current} /></Spec>
        </div>

        <motion.div key={`best-${current}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-[10px] uppercase tracking-luxe text-ivory-dim">Ideal para</span>
          {a.bestFor.map((t) => (
            <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-ivory-muted">{t}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Grid() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden="true">
      <defs>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#F5F4F0" strokeWidth=".5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

function Spec({ n, label, value, k, children }) {
  return (
    <motion.div key={`${label}-${k}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}
      className="flex flex-col items-center rounded-sm border border-white/10 bg-sumi p-4 text-center sm:p-5">
      <div className="flex h-20 w-full items-center justify-center">{children}</div>
      <p className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-luxe text-ivory-dim">
        {n && <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-semibold tracking-normal text-sumi">{n}</span>}
        {label}
      </p>
      <p className="mt-1 font-serif text-lg leading-tight text-ivory">{value}</p>
    </motion.div>
  );
}

/* Zoom a la punta */
function TipMini({ type }) {
  const b = BLADES[type];
  const [tx, ty] = b.tip;
  return (
    <svg viewBox={`${tx - 70} ${ty - 50} 90 60`} className="h-full">
      <motion.path d={b.body} fill="#24242A" stroke="#F5F4F0" strokeOpacity=".5" strokeWidth=".8"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
      <motion.path d={b.edge} fill="none" stroke="#C5A059" strokeWidth="1.6"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.8 }} />
      <circle cx={tx} cy={ty} r="3" fill="#C5A059" />
    </svg>
  );
}

/* Curvatura del filo aislada */
function EdgeMini({ type }) {
  const b = BLADES[type];
  return (
    <svg viewBox="120 60 280 50" className="w-full">
      <line x1="120" y1="98" x2="400" y2="98" stroke="#F5F4F0" strokeOpacity=".15" strokeDasharray="3 4" />
      <motion.path d={b.edge} fill="none" stroke="#C5A059" strokeWidth="2.5" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease }} />
    </svg>
  );
}

/* Sección transversal en V con el ángulo */
function AngleMini({ angle }) {
  const h = 58;
  const dx = Math.tan((angle * Math.PI) / 180) * h;
  const r = 26;
  const ax = Math.tan((angle * Math.PI) / 180) * r;
  return (
    <svg viewBox="0 0 120 80" className="h-full">
      <line x1="60" y1="8" x2="60" y2="74" stroke="#F5F4F0" strokeOpacity=".2" strokeDasharray="2 3" />
      <motion.path d={`M${60 - dx},${74 - h} L60,74 L${60 + dx},${74 - h}`} fill="rgba(197,160,89,0.08)" stroke="#F5F4F0" strokeOpacity=".7" strokeWidth="1.2"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9 }} />
      <motion.path d={`M60,${74 - r} A${r},${r} 0 0 1 ${60 + ax},${74 - Math.sqrt(r * r - ax * ax)}`} fill="none" stroke="#C5A059" strokeWidth="1.6"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.5 }} />
      <motion.text x={60 + dx + 6} y={30} fill="#C5A059" fontSize="14" fontFamily="Cormorant Garamond" fontWeight="600"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>{angle}°</motion.text>
    </svg>
  );
}

/* Movimiento de corte recomendado */
const motions = {
  rock: { animate: { rotate: [0, -12, 0] }, style: { originX: 0.95, originY: 0.75 } },
  push: { animate: { x: [-14, 12, -14], y: [-6, 3, -6] }, style: {} },
  chop: { animate: { y: [-16, 4, -16] }, style: {} },
  pull: { animate: { x: [16, -16, 16], y: [-3, 2, -3] }, style: {} },
};

function MotionMini({ motion: m, type }) {
  const cfg = motions[m] || motions.push;
  return (
    <div className="relative flex h-full w-full items-end justify-center pb-2">
      <motion.div className="w-[78%]" animate={cfg.animate} style={cfg.style}
        transition={{ duration: m === 'chop' ? 0.9 : m === 'pull' ? 2 : 1.6, repeat: Infinity, ease: 'easeInOut' }}>
        <Blade type={type} animateKey={`mot-${type}`} glow={false} className="w-full" />
      </motion.div>
      <span className="absolute bottom-1 left-[8%] right-[8%] h-[3px] rounded bg-[#5A4530]" />
    </div>
  );
}
