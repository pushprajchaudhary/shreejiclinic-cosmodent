/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "navy": "#1B3A6B",
        "navy-dark": "#112952",
        "navy-light": "#2A4F8A",
        "mauve": "#B5739D",
        "mauve-dark": "#9E5F87",
        "mauve-light": "#D4A5C5",
        "mauve-pale": "#F5EBF1",
        "soft-white": "#FAFBFC",
        "bg-grey": "#F0F2F5",
        "pro-grey": "#4A5568",
        "pro-grey-light": "#718096",
        "light-grey": "#F7FAFC",
        "border-grey": "#E2E8F0",
        "success": "#38A169",
      },
      fontFamily: {
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
