import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/hooks/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1180px"
      }
    },
    extend: {
      colors: {
        background: "#08080d",
        surface: "#10111b",
        panel: "#171827",
        line: "rgba(255,255,255,0.12)",
        orange: "#f97316",
        violet: "#8b5cf6",
        emerald: "#10b981",
        gold: "#f59e0b",
        pink: "#ec4899"
      },
      fontFamily: {
        display: ["Montserrat", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "monospace"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(249, 115, 22, 0.25)",
        soft: "0 20px 70px rgba(0, 0, 0, 0.36)"
      },
      backgroundImage: {
        "brand-radial": "radial-gradient(circle at 20% 20%, rgba(249,115,22,0.18), transparent 32%), radial-gradient(circle at 76% 18%, rgba(139,92,246,0.16), transparent 34%)"
      }
    }
  },
  plugins: []
};

export default config;
