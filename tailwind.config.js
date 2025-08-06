/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
  gold: '#D4AF37',   // brighter metallic gold
  charcoal: '#0D0D0D',
},

    },
  },
  plugins: [],
};
