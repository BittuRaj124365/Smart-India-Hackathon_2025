/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ecoGreen: "#2E7D32",
        ecoLight: "#A5D6A7",
        ecoYellow: "#FFD54F",
        ecoBlue: "#4FC3F7",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
