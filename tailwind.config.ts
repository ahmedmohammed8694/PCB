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
        olx: {
          teal: '#002f34',
          tealDark: '#002327',
          cyan: '#00a49f',
          cyanLight: '#23e5db',
          bg: '#f2f4f5',
          card: '#ffffff',
          border: '#ebeee0',
          borderDark: '#cdd7ce',
          yellow: '#ffce32',
          text: '#002f34',
          muted: '#406367',
        },
      },
    },
  },
  plugins: [],
};
export default config;
