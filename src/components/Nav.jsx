import { useEffect, useState } from 'react';
import { copy, store } from '../data/knivesCatalog.js';
import { useMode } from '../mode.js';

const links = [
  { href: '#test', label: copy.nav.quiz },
  { href: '#anatomia', label: copy.nav.anatomy },
  { href: '#cuidado', label: copy.nav.care },
  { href: '#crea-tu-set', label: copy.nav.set },
];

export default function Nav() {
  const { mode, goTo, showSet } = useMode();
  const [scrolled, setScrolled] = useState(false);
  const onLink = (e, href) => {
    e.preventDefault();
    if (href === '#crea-tu-set') showSet();
    else goTo(href);
  };
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'border-b border-white/5 bg-sumi/85 backdrop-blur-md' : ''}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href={store.baseUrl} target={store.linkTarget} className="flex items-center gap-2">
          <span className="hidden font-jp text-lg text-gold sm:inline">日</span>
          <span className="font-serif text-base tracking-wide text-ivory sm:text-xl">{copy.brand}</span>
        </a>
        <div className="ml-3 flex items-center gap-2.5 sm:gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => onLink(e, l.href)}
              className={`text-[9px] uppercase tracking-[0.12em] transition hover:text-gold sm:text-xs sm:tracking-luxe ${l.href === '#crea-tu-set' && mode === 'set' ? 'text-gold' : 'text-ivory-muted'}`}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
