import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { copy, store } from './data/knivesCatalog.js';
import { ModeContext } from './mode.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import ModeTabs from './components/ModeTabs.jsx';
import Quiz from './components/Quiz.jsx';
import Anatomy from './components/Anatomy.jsx';
import Care from './components/Care.jsx';
import Packaging from './components/Packaging.jsx';
import Configurator from './components/Configurator.jsx';

// Si se abre con ?embed=1 (dentro de un iframe) se oculta la cabecera y el hero.
const params = new URLSearchParams(window.location.search);
const embed = params.has('embed');
// ?modo=set o #crea-tu-set abren directamente la pestaña «Crea tu set».
const startMode = params.get('modo') === 'set' || window.location.hash === '#crea-tu-set' ? 'set' : 'advisor';

const ease = [0.22, 1, 0.36, 1];
const fade = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25, ease } },
};

export default function App() {
  const [mode, setModeState] = useState(startMode);
  const [prefill, setPrefill] = useState(null);
  const tabsRef = useRef(null);
  const pendingHash = useRef(null);

  const scrollToTabs = () =>
    setTimeout(() => tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);

  const setMode = useCallback((m) => {
    setModeState(m);
    const url = window.location.pathname + window.location.search + (m === 'set' ? '#crea-tu-set' : '');
    window.history.replaceState(null, '', url);
  }, []);

  const goTo = useCallback((hash) => {
    if (mode === 'advisor') {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      pendingHash.current = hash;
      setMode('advisor');
    }
  }, [mode, setMode]);

  const openSet = useCallback((p) => {
    setPrefill({ ...p, key: Date.now() });
    setMode('set');
    scrollToTabs();
  }, [setMode]);

  const showSet = useCallback(() => { setMode('set'); scrollToTabs(); }, [setMode]);

  const ctx = useMemo(() => ({ mode, setMode, goTo, openSet, showSet }), [mode, setMode, goTo, openSet, showSet]);

  // Tras cambiar de pestaña desde un enlace del menú, baja a la sección pedida.
  const onEntered = () => {
    const hash = pendingHash.current;
    pendingHash.current = null;
    if (!hash) return;
    // La nueva pestaña se monta justo después de la salida: espera a que exista la sección.
    let tries = 0;
    const tryScroll = () => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else if (tries++ < 20) setTimeout(tryScroll, 50);
    };
    setTimeout(tryScroll, 50);
  };

  return (
    <ModeContext.Provider value={ctx}>
      <MotionConfig reducedMotion="user">
        {!embed && <Nav />}
        {!embed && <Hero />}
        <main>
          <div ref={tabsRef} className={`scroll-mt-16 ${embed ? 'pt-10' : 'pt-6'}`}>
            <ModeTabs onChange={(m) => { setMode(m); }} />
          </div>
          <AnimatePresence mode="wait" initial={false} onExitComplete={onEntered}>
            {mode === 'advisor' ? (
              <motion.div key="advisor" {...fade}>
                <Quiz />
                <Anatomy />
                <Care />
                <Packaging />
              </motion.div>
            ) : (
              <motion.div key="set" {...fade}>
                <Configurator prefill={prefill} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        <footer className="border-t border-white/5 py-10 text-center">
          <a href={store.collectionUrl} target={store.linkTarget}
            className="text-[10px] uppercase tracking-luxe text-ivory-dim transition hover:text-gold">
            {copy.footer}
          </a>
        </footer>
      </MotionConfig>
    </ModeContext.Provider>
  );
}
