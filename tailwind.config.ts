import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "media",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        // Primario: azul marino (el color del wordmark "UPREDS" del logo real)
        brand: {
          50: "#eef1f8",
          100: "#dde3f1",
          200: "#b3c0e0",
          300: "#8a9dce",
          400: "#4d5f9e",
          500: "#233570",
          600: "#0F1E4D",
          700: "#0c1940",
          800: "#0a1433",
          900: "#070e24",
        },
        // Acento: rojo de las barras ascendentes del logo
        accent: {
          400: "#f87171",
          500: "#ef4444",
          600: "#DC2626",
        },
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(15, 30, 77, 0.12)",
        card: "0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)",
        glow: "0 10px 40px -12px rgba(220, 38, 38, 0.45)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #0F1E4D 0%, #DC2626 100%)",
        "brand-gradient-soft": "linear-gradient(135deg, #233570 0%, #ef4444 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
