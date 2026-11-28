/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#183D32',
          dark: '#102820',
          light: '#245041',
          50: '#eef4f1',
          100: '#d4e3dc',
          200: '#a9c7b9',
          300: '#6f9d88',
          400: '#4a7d65',
          500: '#2f6049',
          600: '#245041',
          700: '#1d4035',
          800: '#183D32',
          900: '#102820',
        },
        sand: {
          DEFAULT: '#F5F0E6',
          light: '#FBF7EF',
          dark: '#E8DECA',
        },
        accent: {
          DEFAULT: '#D88B45',
          light: '#E5A66B',
          dark: '#B86F2E',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      maxWidth: {
        content: '1280px',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.8s ease forwards',
        slowZoom: 'slowZoom 12s ease-in-out infinite alternate',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
