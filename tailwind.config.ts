import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'firm-black': '#17120F',
        'firm-surface': '#211A15',
        'firm-walnut': '#2B2119',
        'firm-brass': '#B89562',
        'firm-rust': '#8B5E3C',
        'firm-gold': '#B89562',
        'firm-ivory': '#F3EFE8',
        'firm-muted': '#9D9488',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
