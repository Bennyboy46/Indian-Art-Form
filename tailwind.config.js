/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
      },
      colors: {
        // Beige and brown color palette
        sand: {
          50: "#fefdfb",
          100: "#fef7ed",
          200: "#fdefd3",
          300: "#fce0a6",
          400: "#f9c74f",
          500: "#f6b73c",
          600: "#e89611",
          700: "#c1760f",
          800: "#9b5c14",
          900: "#7c4914",
        },
      },
    },
  },
  plugins: [],
};
