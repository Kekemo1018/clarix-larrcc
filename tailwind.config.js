/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#10b981",
          dark: "#059669",
          glow: "#6ee7b7",
        },
        surface: {
          bg: "#030712",
          card: "#111827",
          border: "#1f2937",
        },
      },
    },
  },
  plugins: [],
}
