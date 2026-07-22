import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "media",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2f6ff",
          100: "#e6ecff",
          200: "#c3d0ff",
          300: "#9fb3ff",
          400: "#5c7dff",
          500: "#3358ff",
          600: "#2440db",
          700: "#1b30ad",
          800: "#172783",
          900: "#141f5e",
        },
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(20, 31, 94, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
