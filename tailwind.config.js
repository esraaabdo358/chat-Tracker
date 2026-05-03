/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bank: {
          blue: '#0B2C5C',
          gold: '#C49A45',
          light: '#F8F9FA'
        }
      }
    },
  },
  plugins: [],
}
