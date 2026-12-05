import { motion } from 'framer-motion';

/* Siluetas técnicas en un viewBox 0 0 400 130. Hoja desde x=126; mango wa a la izquierda. */
const serrated = (() => {
  let d = 'M126,96';
  for (let x = 126; x < 356; x += 10) d += ` Q${x + 5},101 ${x + 10},96`;
  return d + ' Q380,94 388,72';
})();

export const BLADES = {
  gyuto: {
    body: 'M126,40 L300,40 Q352,44 388,74 Q344,94 262,98 L126,98 Z',
    edge: 'M126,98 L262,98 Q344,94 388,74',
    tip: [388, 74], belly: [300, 96],
  },
  santoku: {
    body: 'M126,38 L276,38 Q340,40 368,92 Q320,98 250,98 L126,98 Z',
    edge: 'M126,98 L250,98 Q320,98 368,92',
    tip: [368, 92], belly: [260, 98],
  },
  nakiri: {
    body: 'M126,34 L356,34 Q364,34 364,42 L364,92 Q364,98 356,98 L126,98 Z',
    edge: 'M126,98 L362,98',
    tip: [364, 96], belly: [245, 98],
  },
  bunka: {
    body: 'M126,38 L292,38 L378,90 Q330,98 256,98 L126,98 Z',
    edge: 'M126,98 L256,98 Q330,98 378,90',
    tip: [378, 90], belly: [250, 98],
  },
  deba: {
    body: 'M126,36 L196,38 Q268,48 318,86 Q282,96 232,98 L126,98 Z',
    edge: 'M126,98 L232,98 Q282,96 318,86',
    tip: [318, 86], belly: [220, 98],
  },
  yanagiba: {
    body: 'M126,50 L300,52 Q360,56 394,74 Q350,88 270,92 L126,92 Z',
    edge: 'M126,92 L270,92 Q350,88 394,74',
    tip: [394, 74], belly: [260, 92],
  },
  petty: {
    body: 'M126,58 L280,60 Q330,64 362,80 Q320,94 250,96 L126,96 Z',
    edge: 'M126,96 L250,96 Q320,94 362,80',
    tip: [362, 80], belly: [250, 96],
  },
  pan: {
    body: 'M126,46 L372,48 Q388,50 388,72 Q380,94 356,96 L126,96 Z',
    edge: serrated,
    tip: [388, 72], belly: [240, 98],
  },
};

const Handle = () => (
  <g>
    <path d="M22,60 L108,57 L108,83 L22,80 Q16,70 22,60 Z" fill="#2A211B" stroke="#4A3A2C" strokeWidth="1" />
    <path d="M30,64 L100,62" stroke="#3B2E24" strokeWidth="1" />
    <path d="M108,56 L126,55 L126,85 L108,84 Z" fill="#141416" stroke="#C5A059" strokeOpacity=".5" strokeWidth="1" />
  </g>
);

export default function Blade({ type = 'gyuto', animateKey, markers = false, className = '', glow = true }) {
  const b = BLADES[type] || BLADES.gyuto;
  const id = `g-${type}`;
  return (
    <svg viewBox="0 0 400 130" className={className} role="img" aria-label={`Silueta ${type}`}>
      <defs>
        <linearGradient id={`${id}-steel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A3A42" />
          <stop offset=".55" stopColor="#24242A" />
          <stop offset="1" stopColor="#1A1A1F" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <Handle />
      <motion.path
        key={`body-${animateKey ?? type}`}
        d={b.body}
        fill={`url(#${id}-steel)`}
        stroke="#F5F5F0"
        strokeOpacity=".55"
        strokeWidth="1"
        initial={{ pathLength: 0, fillOpacity: 0 }}
        animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { duration: 1.1, ease: [0.65, 0, 0.35, 1] }, fillOpacity: { delay: 0.6, duration: 0.6 } }}
      />
      <motion.path
        key={`edge-${animateKey ?? type}`}
        d={b.edge}
        fill="none"
        stroke="#C5A059"
        strokeWidth="2.2"
        strokeLinecap="round"
        filter={glow ? `url(#${id}-glow)` : undefined}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.7, duration: 0.9, ease: 'easeOut' }}
      />
      {markers && (
        <g fontFamily="Inter" fontSize="9" fill="#0F0F11" fontWeight="600">
          {[b.tip, b.belly].map(([x, y], i) => (
            <motion.g key={`${type}-m${i}`} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4 + i * 0.15 }} style={{ transformOrigin: `${x}px ${y}px` }}>
              <circle cx={x} cy={y} r="11" fill="none" stroke="#C5A059" strokeOpacity=".35">
                <animate attributeName="r" values="8;14;8" dur="2.4s" repeatCount="indefinite" />
                <animate attributeName="stroke-opacity" values=".6;0;.6" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle cx={x} cy={y} r="7" fill="#C5A059" />
              <text x={x} y={y + 3.2} textAnchor="middle">{i + 1}</text>
            </motion.g>
          ))}
        </g>
      )}
    </svg>
  );
}
