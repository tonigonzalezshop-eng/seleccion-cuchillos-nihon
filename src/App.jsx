import { MotionConfig } from 'framer-motion';
import { copy, store } from './data/knivesCatalog.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Quiz from './components/Quiz.jsx';
import Anatomy from './components/Anatomy.jsx';
import Care from './components/Care.jsx';
import Packaging from './components/Packaging.jsx';

// Si se abre con ?embed=1 (dentro de un iframe) se oculta la cabecera y el hero.
const embed = new URLSearchParams(window.location.search).has('embed');

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      {!embed && <Nav />}
      {!embed && <Hero />}
      <main>
        <Quiz />
        <Anatomy />
        <Care />
        <Packaging />
      </main>
      <footer className="border-t border-white/5 py-10 text-center">
        <a href={store.collectionUrl} target={store.linkTarget}
          className="text-[10px] uppercase tracking-luxe text-ivory-dim transition hover:text-gold">
          {copy.footer}
        </a>
      </footer>
    </MotionConfig>
  );
}
