/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        black: {
          100: "#000000",
          40: "rgba(0,0,0,0.4)",
          10: "rgba(0,0,0,0.1)",
          5: "rgba(0,0,0,0.05)",
        },
        primary: {
          blue: "#E4EFFA",
          purple: "#E4E5F9",
        },
        base: {
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
    },
  },
}
