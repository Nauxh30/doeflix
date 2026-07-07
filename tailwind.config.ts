import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        netflix: "#E50914",
        obsidian: "#090909",
        panel: "#181818"
      },
      boxShadow: {
        glow: "0 0 48px rgba(229, 9, 20, 0.24)"
      }
    }
  },
  plugins: []
};

export default config;
