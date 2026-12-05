/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sumi: { DEFAULT: '#0F0F11', 800: '#16161A', 700: '#1D1D22', 600: '#26262C' },
        gold: { DEFAULT: '#C5A059', light: '#D9BC82', dark: '#9C7C3F' },
        ivory: { DEFAULT: '#F5F4F0', muted: '#B9B8B0', dim: '#7C7B75' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        jp: ['"Noto Serif JP"', 'serif'],
      },
      letterSpacing: { luxe: '0.32em' },
    },
  },
  plugins: [],
};
