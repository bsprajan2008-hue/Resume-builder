import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCFB',
          100: '#FAF8F5',
          200: '#F4F0EA',
          300: '#EAE3D9',
          400: '#DDD3C5',
        },
        charcoal: {
          900: '#171513',
          800: '#24211E',
          700: '#38332E',
          600: '#57504A',
          500: '#787067',
        },
        coffee: {
          50: '#FAF5F0',
          100: '#F3E8DD',
          200: '#E5CEB9',
          500: '#8C583A',
          600: '#74462B',
          700: '#5C3722',
          800: '#452919',
        },
        cobalt: {
          50: '#F1F5FB',
          100: '#E1EAF7',
          500: '#2B538A',
          600: '#224270',
          700: '#1A3357',
        },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        serif: ['var(--font-merriweather)', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      boxShadow: {
        soft: '0 2px 12px -2px rgba(28, 25, 23, 0.06), 0 1px 3px -1px rgba(28, 25, 23, 0.04)',
        card: '0 8px 28px -6px rgba(28, 25, 23, 0.08), 0 2px 6px -2px rgba(28, 25, 23, 0.04)',
        paper: '0 14px 40px -10px rgba(28, 25, 23, 0.14), 0 2px 8px -2px rgba(28, 25, 23, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
