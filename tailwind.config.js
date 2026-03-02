/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}', './ui/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        goblin: {
          emerald: '#0ccf8e',
          shadow: '#101828',
          mist: '#f1f5f9'
        }
      }
    }
  },
  plugins: []
};
