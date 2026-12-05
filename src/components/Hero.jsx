import { motion } from 'framer-motion';
import { copy, quiz, anatomyOrder, careGuide } from '../data/knivesCatalog.js';
import Icon from './Icons.jsx';
import { useMode } from '../mode.js';

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { goTo, showSet } = useMode();
  return (
    <header className="relative flex min-h-[88vh] items-center justify-center overflow-hidden px-5 pt-20">
      <motion.span
        className="pointer-events-none absolute select-none font-jp text-[38vw] leading-none text-white/[0.025] sm:text-[24vw]"
        initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2, ease }}
      >{copy.heroKanji}</motion.span>

      {/* Trazo de filo que cruza la escena */}
      <svg className="pointer-events-none absolute inset-x-0 top-1/2 h-40 w-full -translate-y-1/2" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
        <motion.path d="M-20,120 C300,120 700,110 1220,30" fill="none" stroke="#C5A059" strokeWidth="1" strokeOpacity=".5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 2.2, ease }} />
      </svg>

      <div className="relative text-center">
        <motion.p className="text-xs uppercase tracking-luxe text-gold"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
          {copy.heroEyebrow}
        </motion.p>
        <h1 className="mt-6 whitespace-pre-line font-serif text-5xl font-medium leading-[1.05] text-ivory sm:text-7xl">
          {copy.heroTitle.split('\n').map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.35 + i * 0.15, duration: 1, ease }}>
                {i === 1 ? <em className="font-normal text-gold-light">{line}</em> : line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div className="mt-12 flex flex-col items-center gap-6"
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
          <a href="#test" onClick={(e) => { e.preventDefault(); goTo('#test'); }} className="group inline-flex items-center gap-3 border border-gold px-8 py-4 text-xs uppercase tracking-luxe text-ivory transition hover:bg-gold hover:text-sumi">
            {copy.heroCta}
            <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#crea-tu-set"
            onClick={(e) => { e.preventDefault(); showSet(); }}
            className="group inline-flex items-center gap-3 px-6 py-4 text-xs uppercase tracking-luxe text-ivory-muted transition hover:text-gold">
            <Icon name="gift" className="h-4 w-4 text-gold" /> {copy.nav.set}
          </a>
          </div>
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-luxe text-ivory-dim">
            <span>{quiz.length} pasos</span><span className="h-1 w-1 rounded-full bg-gold" />
            <span>{anatomyOrder.length} hojas</span><span className="h-1 w-1 rounded-full bg-gold" />
            <span>{careGuide.length} gestos</span>
          </div>
        </motion.div>
      </div>

      <motion.span className="absolute bottom-8 left-1/2 h-12 w-px -translate-x-1/2 bg-gradient-to-b from-gold to-transparent"
        animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.4, 1, 0.4] }} style={{ originY: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} />
    </header>
  );
}
