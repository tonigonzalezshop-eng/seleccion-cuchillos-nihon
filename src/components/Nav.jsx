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
          <span className="font-jp text-lg text-gold">日</span>
          <span className="font-serif text-xl tracking-wide text-ivory">{copy.brand}</span>
        </a>
        <div className="flex items-center gap-5 sm:gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[10px] uppercase tracking-luxe text-ivory-muted transition hover:text-gold sm:text-xs">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
