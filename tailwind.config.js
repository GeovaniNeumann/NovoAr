/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        frost: '#E4EEF6',
        navy: { DEFAULT: '#0A2540', 700: '#12385F', 900: '#06182B' },
        azul: { DEFAULT: '#0F6AB8', 300: '#7CC0F2', 400: '#3FA0E8' },
        hose: '#D93A2B',
        wpp: '#34D673',
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'Impact', 'sans-serif'],
        sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
