/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        espresso: "#2C1E16",
        caramel: "#B87A4B",
        cream: "#F7F3EE",
      },
    },
  },
  plugins: [],
};