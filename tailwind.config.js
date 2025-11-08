
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#0B0E13",
        onyx: "#12161C",
        ochre: "#C2852C",
        amber: "#D4A373",
        gold: "#E7B24B",
        sand: "#F2E6D8",
      },
      fontFamily: {
        display: ["ui-serif", "Georgia", "serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.35)"
      }
    },
  },
  plugins: [],
}
