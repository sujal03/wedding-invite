import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#fdf6ef',
        blush: '#f9e8e4',
        wine: {
          DEFAULT: '#6e1f2f',
          deep: '#4a1522',
        },
        gold: {
          light: '#e8cf8a',
          DEFAULT: '#d4af37',
          dark: '#a8842a',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        card: '0 18px 40px -18px rgba(74, 21, 34, 0.45)',
        book: '0 30px 60px -20px rgba(74, 21, 34, 0.55)',
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
} satisfies Config;
