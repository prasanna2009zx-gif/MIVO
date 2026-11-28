/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "media",
  theme: {
    extend: {
      colors: { violet: { mivo: "#7C3AED" }, pink: { mivo: "#EC4899" }, night: "#0B0B12" },
      borderRadius: { "4xl": "28px" }
    }
  },
  plugins: []
};
