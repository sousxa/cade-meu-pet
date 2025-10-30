/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  important: true, // Isso faz com que o Tailwind use !important, garantindo que sobrescreva os estilos do MUI
  theme: {
    extend: {},
  },
  plugins: [],
}