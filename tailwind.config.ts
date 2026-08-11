import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        pcb: {
          dark: '#0B0F19',
          card: '#111827',
          border: '#1F2937',
          accent: '#00F2FE',
          accentHover: '#4FACFE',
        },
      },
    },
  },
  plugins: [],
};
export default config;
