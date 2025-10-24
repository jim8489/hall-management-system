/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:"#eef7ff", 100:"#d9ebff", 200:"#b3d7ff", 300:"#86c0ff",
          400:"#54a3ff", 500:"#2b87ff", 600:"#1869db", 700:"#1252aa",
          800:"#103f84", 900:"#0d3269"
        }
      }
    }
  },
  plugins: [require('@tailwindcss/forms')],
}
