import { useEffect, useState } from 'react';
import { copy, store } from '../data/knivesCatalog.js';

const links = [
  { href: '#test', label: copy.nav.quiz },
  { href: '#anatomia', label: copy.nav.anatomy },
  { href: '#cuidado', label: copy.nav.care },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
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
        <div className="ml-4 flex items-center gap-3 sm:gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[9px] uppercase tracking-[0.18em] text-ivory-muted transition hover:text-gold sm:text-xs sm:tracking-luxe">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
