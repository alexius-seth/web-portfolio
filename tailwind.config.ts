import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0C0C0C",
          soft: "#161514",
          line: "#38332D",
        },
        bone: "#EFE8DC",
        ash: "#9C9488",
        crimson: "#C82828",
        gold: "#C29B48",
      },
      fontFamily: {
        display: ["Anton", "Impact", "'Arial Narrow'", "sans-serif"],
        sans: ["'Space Grotesk'", "'Segoe UI'", "Roboto", "Arial", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
