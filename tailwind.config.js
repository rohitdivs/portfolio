/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0D1117", // GitHub's Deep Dark
        accent: "#2EB67D",     // Testing Pass Green
        error: "#E01E5A",      // Bug/Fail Red
        surface: "#161B22",    // Cards/Sections
      },
    },
  },
  plugins: [],
}