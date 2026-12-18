/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'forest-green': '#183D2B',
        'machinery-green': '#285C3B',
        'harvest-gold': '#E8B33E',
        'field-olive': '#718355',
        'warm-ivory': '#F8F5EC',
        'pure-white': '#FFFFFF',
        'earth-brown': '#785A3C',
        'industrial-charcoal': '#202820',
        'muted-stone': '#626B60',
        'deep-forest': '#10271D',
        'soft-sage': '#E7EDE3',
        'machinery-border': '#D7DED3',
        'dark-gold': '#805900'
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['"Public Sans"', 'sans-serif']
      },
      maxWidth: {
        site: '1440px',
        content: '1280px'
      },
      borderRadius: {
        btn: '5px',
        card: '8px',
        editorial: '10px',
        panel: '6px'
      }
    }
  },
  plugins: []
};
