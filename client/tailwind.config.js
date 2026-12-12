/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        vermilion: "#FB5724",
        navy: "#11223E",
        offwhite: "#FAF7F2",
      },
      fontFamily: {
        display: ['"Archivo Black"', "sans-serif"],
        serif: ['"Instrument Serif"', "serif"],
        sans: ['"Inter"', "sans-serif"],
      },
      fontSize: {
        "hero-display": ["clamp(5rem, 16vw, 22rem)", { lineHeight: "0.86" }],
        "section-display": [
          "clamp(3rem, 9.5vw, 10rem)",
          { lineHeight: "0.88" },
        ],
      },
    },
  },
  plugins: [],
};
