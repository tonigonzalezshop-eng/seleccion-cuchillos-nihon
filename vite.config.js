import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' → todas las rutas son relativas: funciona en cualquier subcarpeta
// de Hostinger (p. ej. /asesor/) y dentro de un <iframe>.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
