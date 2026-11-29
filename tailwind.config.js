/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        maple: {
          red: '#c0392b',
          dark: '#9b2622',
        },
        navy: {
          DEFAULT: '#1a2e4a',
          light: '#243d61',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
