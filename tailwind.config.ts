import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0B3B24',      // Deep forest green
          lime: '#8FC73E',      // Vibrant lime green
          light: '#EBF4DD',     // Soft light green
          hoverDark: '#082D1B',
          hoverLime: '#7CB331',
        },
      },
    },
  },
  plugins: [],
};
export default config;