/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        shuriken: ["LastShuriken", "sans-serif"],
      },
      colors: {
        primaryRed: "#B0322C",
        darkRed: "#7A1E1B",
        bgDark: "#120A0A",
        deepBrown: "#1E1312",
        beige: "#E6D2B5",
        lightBeige: "#F1E2C8",
        borderRed: "#8E2320",
      },
    },
  },
  plugins: [],
};
