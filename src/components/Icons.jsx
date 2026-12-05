/* Iconos de línea minimalistas (24×24, trazo 1.4). */
const base = {
  width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none',
  stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round',
};

const paths = {
  fish: <><path d="M3 12c3-4 8-5 12-3l4-3v12l-4-3c-4 2-9 1-12-3z" /><circle cx="8" cy="11" r=".6" fill="currentColor" /></>,
  leaf: <><path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15z" /><path d="M5 19L14 10" /></>,
  bowl: <><path d="M3 11h18a9 9 0 0 1-18 0z" /><path d="M9 7c0-1.5 1-2 1-3M13 7c0-1.5 1-2 1-3" /></>,
  bread: <><path d="M4 11c0-3 3.5-5 8-5s8 2 8 5c0 1-1 1.5-1.5 1.5V19H5.5v-6.5C5 12.5 4 12 4 11z" /><path d="M9 9l1 2M13 9l1 2" /></>,
  feather: <><path d="M20 4C12 4 6 10 6 18l8-8" /><path d="M6 18l-2 2M10 14h5" /></>,
  balance: <><path d="M12 4v16M7 20h10M5 7h14" /><path d="M5 7l-3 6h6zM19 7l-3 6h6z" /></>,
  weight: <><path d="M7 9h10l2 11H5z" /><circle cx="12" cy="6" r="2.5" /></>,
  shield: <><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></>,
  flame: <><path d="M12 21c-4 0-6-3-6-6 0-4 4-6 4-10 3 2 4 4 4 6 1-1 2-2 2-3 2 2 2 4 2 7 0 3-2 6-6 6z" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  back: <><path d="M19 12H5M11 6l-6 6 6 6" /></>,
  restart: <><path d="M4 12a8 8 0 1 0 3-6.2" /><path d="M4 4v4h4" /></>,
  ruler: <><path d="M3 15l12-12 6 6-12 12z" /><path d="M7 11l2 2M10 8l2 2M13 5l2 2" /></>,
  steel: <><path d="M4 20L20 4M8 20l12-12M4 16L16 4" /></>,
  diamond: <><path d="M12 3l7 9-7 9-7-9z" /></>,
  angle: <><path d="M4 20h16M4 20L16 6" /><path d="M10 20a6 6 0 0 0-1.5-4" /></>,
  hammer: <><path d="M4 9l5-5 4 4-5 5z" /><path d="M11 10l9 9" /></>,
  grip: <><rect x="8" y="3" width="8" height="18" rx="2" /><path d="M8 8h8M8 16h8" /></>,
  check: <><path d="M5 12l5 5 9-10" /></>,
  gift: <><rect x="3" y="9" width="18" height="12" rx="1" /><path d="M3 13h18M12 9v12" /><path d="M12 9C10 5 6 5 7 8c.4 1 3 1 5 1zM12 9c2-4 6-4 5-1-.4 1-3 1-5 1z" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="1" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  edit: <><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13 7l4 4" /></>,
  chat: <><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /><path d="M9 10.5c.5 2 2 3.5 4.5 4.5l1.5-1.5 2 1" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 7l9 6 9-6" /></>,
  coin: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="6" strokeOpacity=".5" /><rect x="10" y="10" width="4" height="4" /></>,
  bag: <><path d="M5 8h14l-1 13H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
};

export default function Icon({ name, className = 'w-5 h-5', ...rest }) {
  return (
    <svg {...base} className={className} aria-hidden="true" {...rest}>
      {paths[name] || paths.diamond}
    </svg>
  );
}
