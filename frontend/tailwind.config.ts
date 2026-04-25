import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fef2f5',
          100: '#fde6ec',
          200: '#fbccd9',
          300: '#f7a3b8',
          400: '#f06d8e',
          500: '#e6406a',
          600: '#d22156',
          700: '#b01548',
          800: '#931542',
          900: '#7d163e',
        },
        surface: {
          DEFAULT: '#0f1115',
          raised: '#161922',
          muted: '#1f2330',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Bebas Neue"', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
