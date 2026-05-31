/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          black: '#050505',
          dark: '#0a0a0a',
          purple: '#8b5cf6',
          blue: '#3b82f6',
        }
      }
    },
  },
  plugins: [],
}