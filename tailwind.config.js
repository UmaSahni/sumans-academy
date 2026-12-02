/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#EAB308',
          bright: '#FFC91A',
          dark: '#A16207',
          soft: '#FEF3C7',
        },
        ink: '#0A0A0A',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 10px 30px -10px rgba(234, 179, 8, 0.45)',
      },
    },
  },
  plugins: [],
};
