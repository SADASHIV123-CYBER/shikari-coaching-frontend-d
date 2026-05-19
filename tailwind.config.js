/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}', './Components/**/*.{js,jsx}', './Pages/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Tiro Devanagari Marathi"', 'Hind', 'serif'],
        sans: ['Mukta', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        ui: ['Inter', 'Mukta', 'system-ui', 'sans-serif'],
      },
      colors: {
        saffron: '#E67E22',
        maroon: '#7A1E1E',
        gold: '#D4A017',
        ivory: '#FFF8EE',
        charcoal: '#161616',
        green: '#1F6B42',
      },
      boxShadow: {
        premium: '0 24px 60px -24px rgba(92,20,20,.35), 0 4px 12px rgba(92,20,20,.08)',
      },
    },
  },
  plugins: [],
};