/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101c3a",
        raised: "#182950",
        line: "#33477a",
        soft: "#b7c3dd",
        accent: "#4cc9f0",
      },
      fontFamily: {
        sans: ["Hanken Grotesk", "system-ui", "sans-serif"],
        signature: ["Great Vibes", "cursive"],
      },
    },
  },
  plugins: [],
};
