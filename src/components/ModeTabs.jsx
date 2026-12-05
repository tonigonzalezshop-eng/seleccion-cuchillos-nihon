import { motion } from 'framer-motion';
import { copy } from '../data/knivesCatalog.js';
import { useMode } from '../mode.js';

const tabs = [
  { id: 'advisor', kanji: '選', label: copy.tabs.advisor },
  { id: 'set', kanji: '贈', label: copy.tabs.set },
];

/* Selector de pestañas: Asesor de cuchillos ↔ Crea tu set / Regalo */
export default function ModeTabs({ onChange }) {
  const { mode } = useMode();
  return (
    <div className="mx-auto max-w-xl px-5">
      <div role="tablist" aria-label="Secciones" className="grid grid-cols-2 rounded-full border border-white/10 bg-sumi-800/80 p-1 backdrop-blur">
        {tabs.map((t) => {
          const active = mode === t.id;
          return (
            <button key={t.id} role="tab" aria-selected={active} onClick={() => onChange(t.id)}
              className="relative flex items-center justify-center gap-2 rounded-full px-3 py-3 text-[10px] uppercase tracking-[0.14em] sm:text-xs sm:tracking-widest">
              {active && (
                <motion.span layoutId="mode-pill" className="absolute inset-0 rounded-full bg-gold"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <span className={`relative font-jp text-sm tracking-normal transition-colors ${active ? 'text-sumi' : 'text-gold'}`}>{t.kanji}</span>
              <span className={`relative transition-colors ${active ? 'text-sumi' : 'text-ivory-muted hover:text-ivory'}`}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
