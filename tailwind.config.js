export default {
  content: ['./*.html', './pages/*.html', './assets/**/*.{js,css}'],
  theme: {
    extend: {
      colors: {
        forest: '#254D3B',
        ivory: '#F8F6F0',
        gold: '#B89A69',
        beige: '#D9CBB5',
        charcoal: '#292D2A',
        palegold: '#F2EADF'
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
}
