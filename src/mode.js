import { createContext, useContext } from 'react';

/* Pestaña activa («advisor» | «set») y acciones para cambiar entre ellas. */
export const ModeContext = createContext({
  mode: 'advisor',
  setMode: () => {},
  goTo: () => {}, // goTo('#test') → vuelve al asesor y baja a esa sección
  openSet: () => {},
  showSet: () => {}, // abre la pestaña «Crea tu set» conservando lo elegido // openSet({ items, occasion, presentation, step }) → abre el configurador
});

export const useMode = () => useContext(ModeContext);
