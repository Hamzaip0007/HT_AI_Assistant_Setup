/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080808',
        charcoal: '#151515',
        gold: { DEFAULT: '#D4AF37', soft: '#E8CB6A', dim: '#8A7326' },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: { gold: '0 0 32px -6px rgba(212,175,55,.55)' },
    },
  },
  plugins: [],
};
