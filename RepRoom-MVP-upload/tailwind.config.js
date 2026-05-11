/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#07080b",
        charcoal: "#11151c",
        steel: "#1a202b",
        volt: "#35ff7b",
        bolt: "#23a7ff",
        ember: "#ff7a1a",
      },
      boxShadow: {
        glow: "0 0 32px rgba(53, 255, 123, 0.16)",
        blueglow: "0 0 28px rgba(35, 167, 255, 0.16)",
      },
    },
  },
  plugins: [],
};
