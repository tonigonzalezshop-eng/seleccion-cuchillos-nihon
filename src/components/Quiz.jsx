import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { quiz, copy, store, gift } from '../data/knivesCatalog.js';
import { GiftIcon } from './Packaging.jsx';
import { recommend, formatPrice, productLink } from '../utils.js';
import Icon from './Icons.jsx';
import Blade from './Blade.jsx';
import SectionTitle from './SectionTitle.jsx';

const ease = [0.22, 1, 0.36, 1];
const slide = {
  initial: (dir) => ({ opacity: 0, x: dir * 40 }),
  animate: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
  exit: (dir) => ({ opacity: 0, x: dir * -40, transition: { duration: 0.3, ease } }),
};

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [answers, setAnswers] = useState({});
  const done = step >= quiz.length;

  const choose = (qid, oid) => {
    setAnswers((a) => ({ ...a, [qid]: oid }));
    setDir(1);
    setTimeout(() => setStep((s) => s + 1), 260);
  };
  const back = () => { setDir(-1); setStep((s) => Math.max(0, s - 1)); };
  const restart = () => { setDir(-1); setAnswers({}); setStep(0); };

  return (
    <section id="test" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5">
        <SectionTitle index="一" title={copy.quizTitle} />

        {/* Progreso */}
        <div className="mb-10 flex items-center justify-center gap-3">
          {quiz.map((q, i) => (
            <div key={q.id} className="flex items-center gap-3">
              <motion.span
                className="block h-[3px] rounded-full"
                animate={{
                  width: i === step ? 48 : 22,
                  backgroundColor: i < step || done ? '#C5A059' : i === step ? '#F5F5F0' : '#2E2E35',
                }}
                transition={{ duration: 0.4, ease }}
              />
            </div>
          ))}
        </div>

        <div className="relative min-h-[420px]">
          <AnimatePresence mode="wait" custom={dir}>
            {!done ? (
              <motion.div key={quiz[step].id} custom={dir} variants={slide} initial="initial" animate="animate" exit="exit">
                <QuizStep q={quiz[step]} selected={answers[quiz[step].id]} onChoose={choose} />
                {step > 0 && (
                  <button onClick={back}
                    className="mx-auto mt-10 flex items-center gap-2 text-xs uppercase tracking-luxe text-ivory-dim transition hover:text-gold">
                    <Icon name="back" className="h-4 w-4" /> Atrás
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div key="result" custom={dir} variants={slide} initial="initial" animate="animate" exit="exit">
                <Result answers={answers} onRestart={restart} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function QuizStep({ q, selected, onChoose }) {
  const cols = q.options.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : q.options.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 max-w-2xl mx-auto';
  return (
    <div>
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs uppercase tracking-luxe text-gold">
          Paso {q.step} <span className="ml-2 font-jp tracking-normal text-ivory-dim">{q.kanji}</span>
        </p>
        <h3 className="font-serif text-3xl text-ivory sm:text-4xl">{q.question}</h3>
      </div>
      <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${cols}`}>
        {q.options.map((o, i) => {
          const active = selected === o.id;
          return (
            <motion.button
              key={o.id}
              onClick={() => onChoose(q.id, o.id)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.08 * i + 0.1, duration: 0.5, ease } }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className={`group relative flex flex-col items-center gap-4 overflow-hidden rounded-sm border px-4 py-8 text-center transition-colors duration-300
                ${active ? 'border-gold bg-gold/10' : 'border-white/10 bg-sumi-800 hover:border-gold/60'}`}
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <span className={`flex h-14 w-14 items-center justify-center rounded-full border transition-colors duration-300
                ${active ? 'border-gold text-gold' : 'border-white/15 text-ivory-muted group-hover:border-gold/60 group-hover:text-gold'}`}>
                <Icon name={o.icon} className="h-6 w-6" />
              </span>
              <span className="font-serif text-xl text-ivory">{o.label}</span>
              <span className="text-xs text-ivory-dim">{o.hint}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function Result({ answers, onRestart }) {
  const { best, alt } = recommend(answers);
  const specs = [
    { icon: 'ruler', label: 'Longitud', value: best.lengthMm && `${best.lengthMm} mm` },
    { icon: 'steel', label: 'Acero', value: best.steel },
    { icon: 'diamond', label: 'Dureza', value: best.hrc && `${best.hrc} HRC` },
    { icon: 'angle', label: 'Espesor', value: best.thicknessMm && `${String(best.thicknessMm).replace('.', ',')} mm` },
    { icon: 'hammer', label: 'Acabado', value: best.finish },
    { icon: 'grip', label: 'Mango', value: best.handle },
    { icon: 'angle', label: 'Ángulo', value: best.angle && `${best.angle}°` },
  ].filter((s) => s.value).slice(0, 4);

  return (
    <div>
      <div className="relative overflow-hidden rounded-sm border border-gold/30 bg-gradient-to-br from-sumi-700 via-sumi-800 to-sumi">
        <span className="pointer-events-none absolute -right-6 -top-10 select-none font-jp text-[180px] leading-none text-white/[0.03]">{best.kanji}</span>
        <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1.15fr_1fr] md:items-center">
          {/* Visual */}
          <div className="relative">
            {best.image ? (
              <motion.img src={best.image} alt={best.name} className="aspect-[4/3] w-full rounded-sm object-cover"
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} />
            ) : (
              <Blade type={best.type} animateKey={best.id} className="w-full" />
            )}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {best.highlights.map((h, i) => (
                <motion.span key={h}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.15 }}
                  className="flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/5 px-3 py-1.5 text-xs text-ivory">
                  <Icon name="check" className="h-3.5 w-3.5 text-gold" /> {h}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Datos */}
          <div>
            <p className="text-xs uppercase tracking-luxe text-gold">{copy.resultEyebrow}</p>
            <h3 className="mt-3 font-serif text-4xl text-ivory sm:text-5xl">
              {best.name.split(' ').map((w, i) => (
                <span key={i} className="whitespace-nowrap">{i > 0 && ' '}{w}</span>
              ))}
            </h3>
            <p className="mt-2 font-serif text-lg italic text-ivory-muted">{best.tagline}</p>

            <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-white/10">
              {specs.map((s) => (
                <div key={s.label} className="flex items-center gap-3 bg-sumi-800 px-3 py-3">
                  <Icon name={s.icon} className="h-4 w-4 shrink-0 text-gold" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-ivory-dim">{s.label}</p>
                    <p className="truncate text-sm text-ivory">{s.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <span className="font-serif text-4xl text-ivory">{formatPrice(best.price)}</span>
              <a href={productLink(best.url)} target={store.linkTarget} rel="noopener"
                className="group inline-flex items-center gap-3 bg-gold px-6 py-3.5 text-xs font-medium uppercase tracking-luxe text-sumi transition hover:bg-gold-light">
                {copy.resultCta}
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            {gift.enabled && (
              <a href="#packaging" className="mt-4 inline-flex items-center gap-2 text-xs text-gold-light transition hover:text-gold">
                <GiftIcon className="h-4 w-4" /> {gift.short}{gift.value ? ` (valorado en ${formatPrice(gift.value)})` : ''}
              </a>
            )}
            <p className="mt-3 text-[11px] text-ivory-dim">
              {best.careNote || (best.steelType === 'inox' ? 'Acero inoxidable · cuidado sencillo' : 'Alto carbono · desarrolla pátina')}
            </p>
          </div>
        </div>
      </div>

      {/* Alternativa + reinicio */}
      <div className="mt-6 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
        {alt && (
          <a href={productLink(alt.url)} target={store.linkTarget} rel="noopener"
            className="group flex items-center gap-4 rounded-sm border border-white/10 bg-sumi-800 px-4 py-3 transition hover:border-gold/50">
            <Blade type={alt.type} animateKey={`alt-${alt.id}`} className="h-10 w-28" glow={false} />
            <div>
              <p className="text-[10px] uppercase tracking-widest text-ivory-dim">{copy.resultAlt}</p>
              <p className="font-serif text-lg text-ivory">{alt.name} <span className="ml-2 text-sm text-gold">{formatPrice(alt.price)}</span></p>
            </div>
            <Icon name="arrow" className="ml-auto h-4 w-4 text-ivory-dim transition group-hover:translate-x-1 group-hover:text-gold" />
          </a>
        )}
        <button onClick={onRestart}
          className="flex items-center justify-center gap-2 px-4 py-3 text-xs uppercase tracking-luxe text-ivory-muted transition hover:text-gold">
          <Icon name="restart" className="h-4 w-4" /> {copy.resultRestart}
        </button>
      </div>
    </div>
  );
}
