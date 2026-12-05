import { Fragment } from 'react';
import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];
const RED = '#B0342A';

/* Nombre que no se parte por el guion («JP-» / «210»): cada palabra va entera. */
export function Name({ children }) {
  return String(children).split(' ').map((w, i) => (
    <Fragment key={i}>{i > 0 && ' '}<span className="whitespace-nowrap">{w}</span></Fragment>
  ));
}

/* Primera letra en minúscula («Pañuelo NIHON» → «pañuelo NIHON»). */
export const lcFirst = (t = '') => t.charAt(0).toLowerCase() + t.slice(1);

/* Miniatura de producto: foto o, si aún no hay, un azulejo con su kanji. */
export function ProductThumb({ product, className = '' }) {
  if (product?.image) {
    return <img src={product.image} alt={product.name} loading="lazy" className={`object-cover ${className}`} />;
  }
  return (
    <span className={`flex items-center justify-center bg-sumi-700 font-jp text-gold/70 ${className}`}>
      {product?.kanji || '品'}
    </span>
  );
}

/* Collage de las fotos de un set o pack (1–4 piezas, «+n» si hay más). */
export function SetCollage({ products, className = 'aspect-[4/3]' }) {
  const shown = products.slice(0, 4);
  const extra = products.length - shown.length;
  const n = shown.length;
  const grid = n === 1 ? 'grid-cols-1' : n === 2 ? 'grid-cols-2' : 'grid-cols-2 grid-rows-2';
  return (
    <div className={`grid gap-px overflow-hidden bg-gold/25 ${grid} ${className}`}>
      {shown.map((p, i) => (
        <div key={p.id} className={`relative overflow-hidden bg-sumi ${n === 3 && i === 0 ? 'row-span-2' : ''}`}>
          <ProductThumb product={p} className="h-full w-full text-3xl transition-transform duration-700 group-hover:scale-105" />
          {extra > 0 && i === n - 1 && (
            <span className="absolute inset-0 flex items-center justify-center bg-sumi/70 font-serif text-3xl text-ivory">+{extra}</span>
          )}
        </div>
      ))}
    </div>
  );
}

/* Lazo mizuhiki (nudo awaji simplificado) para la tarjeta de dedicatoria. */
export function Mizuhiki({ className = '' }) {
  const cords = [
    { o: -3, c: RED },
    { o: 0, c: '#C5A059' },
    { o: 3, c: RED },
  ];
  return (
    <svg viewBox="0 0 400 48" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {cords.map(({ o, c }, i) => {
        const y = 16 + o;
        const d = [
          `M-10,${y} L168,${y}`,
          `M168,${y} C146,${y} 146,${y + 24} 170,${y + 22} C186,${y + 20} 192,${y + 8} 200,${y}`,
          `M232,${y} C254,${y} 254,${y + 24} 230,${y + 22} C214,${y + 20} 208,${y + 8} 200,${y}`,
          `M186,${y + 6} C176,${y - 14} 224,${y - 14} 214,${y + 6}`,
          `M232,${y} L410,${y}`,
        ].join(' ');
        return (
          <motion.path key={i} d={d} fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2 + i * 0.12, duration: 1.4, ease }} />
        );
      })}
    </svg>
  );
}

/* Tarjeta de dedicatoria japonesa (marfil, sello hanko y lazo mizuhiki). */
export function DedicationCard({ to, message, from, seal = '贈', sample = '', className = '' }) {
  const text = (message || '').trim();
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, ease }}
      style={{ transformPerspective: 900 }}
      className={`relative mx-auto w-full max-w-md overflow-hidden rounded-[3px] bg-[#F5F4F0] px-7 pb-7 pt-14 text-sumi shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] sm:px-9 sm:pb-9 ${className}`}
    >
      {/* textura de papel washi */}
      <span className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'radial-gradient(rgba(156,124,63,0.09) 1px, transparent 1.3px)', backgroundSize: '7px 7px' }} />
      <span className="pointer-events-none absolute inset-3 border border-[#C5A059]/50" />
      <Mizuhiki className="pointer-events-none absolute inset-x-0 top-2 w-full" />
      <span className="absolute right-6 top-16 font-jp text-[11px] tracking-[0.5em] text-[#9C7C3F]" style={{ writingMode: 'vertical-rl' }}>
        心を込めて
      </span>

      <div className="relative pr-8">
        <p className="text-[10px] uppercase tracking-luxe text-[#9C7C3F]">Para</p>
        <p className="mt-1 min-h-[2rem] break-words font-serif text-2xl text-sumi">{to || <span className="text-sumi/30">…</span>}</p>
        <span className="my-4 block h-px w-10 bg-[#C5A059]" />
        <p className={`min-h-[5.5rem] whitespace-pre-line break-words font-serif text-xl italic leading-snug ${text ? 'text-sumi/90' : 'text-sumi/35'}`}>
          {text || sample}
        </p>
        <p className="mt-5 min-h-[1.75rem] break-words font-serif text-lg text-sumi/80">{from ? `— ${from}` : ''}</p>
      </div>

      <div className="relative mt-4 flex items-end justify-between">
        <p className="text-[9px] uppercase tracking-luxe text-sumi/40">NihonyaStore</p>
        <span className="flex h-12 w-12 rotate-[-6deg] items-center justify-center rounded-[4px] font-jp text-xl text-[#F5F4F0]"
          style={{ background: RED, boxShadow: 'inset 0 0 0 2px #F5F4F0, inset 0 0 0 3px ' + RED }}>
          {seal}
        </span>
      </div>
    </motion.div>
  );
}
