/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f4f6fa',
          100: '#e8edf5',
          200: '#cdd9ea',
          300: '#a4bcd6',
          400: '#7498bf',
          500: '#517ba8',
          600: '#3e628c',
          700: '#345071',
          800: '#2d445e',
          900: '#1b2d44',
          950: '#0e1a2b',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px rgba(14, 26, 43, 0.06), 0 8px 24px -8px rgba(14, 26, 43, 0.12)',
        'card-hover':
          '0 2px 4px rgba(14, 26, 43, 0.08), 0 16px 40px -12px rgba(14, 26, 43, 0.2)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.35s ease-out both',
      },
    },
  },
  plugins: [],
};
