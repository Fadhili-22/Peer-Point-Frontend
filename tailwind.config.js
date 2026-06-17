/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2D7D8A",
        "primary-dark": "#006470",
        background: "#F8F6F2",
        "dark-surface": "#1E2A35",
        success: "#10B981",
        warning: "#F59E0B",
        danger: "#EF4444",
        crisis: "#CC0000",
        "crisis-light": "#FFDAD4",
        "soft-teal": "#E9F2F3",
        "surface-low": "#ECF4FF",
      },
      fontFamily: {
        heading: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Work Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
