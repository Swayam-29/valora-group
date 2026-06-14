import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        foreground: "#111111",
        secondary: "#6B7280",
        alternate: "#F5F5F4",
        accent: {
          base: "#D6CFC7", // Soft beige
          dark: "#111111", // Black for solid buttons
          gold: "#C0A080", // Luxury warm gold/beige
        }
      },
    },
  },
  plugins: [],
};
export default config;
