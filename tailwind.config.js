/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'colegio-green': '#5cb85c',
        'colegio-green-dark': '#4a934a',
        'colegio-yellow': '#f0ad4e',
        'colegio-yellow-dark': '#c08a3e',
        'colegio-red': '#d9534f',
      },
      keyframes: {
        blob: {
          '0%, 100%': { 'border-radius': '63% 37% 30% 70% / 50% 45% 55% 50%' },
          '50%': { 'border-radius': '37% 63% 70% 30% / 45% 50% 50% 55%' },
        },
      },
      animation: {
        blob: 'blob 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}