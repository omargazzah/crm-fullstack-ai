/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        surface: "#f6f7f9",
        line: "#d9dee7",
        brand: "#2563eb",
        success: "#15803d",
        warning: "#b45309",
        danger: "#b91c1c"
      }
    }
  },
  plugins: []
};
