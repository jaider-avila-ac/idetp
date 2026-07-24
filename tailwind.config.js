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
        'colegio-yellow': '#f0ad4e',
        'colegio-red': '#d9534f',
      }
    },
  },
  plugins: [],
}