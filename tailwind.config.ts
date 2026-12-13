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
        brand: {
          yellow: 'var(--brand-yellow)',
          'yellow-deep': 'var(--brand-yellow-deep)',
          'yellow-soft': 'var(--brand-yellow-soft)',
          brown: 'var(--brand-brown)',
          'brown-deep': 'var(--brand-brown-deep)',
          'brown-muted': 'var(--brand-brown-muted)',
          sky: 'var(--brand-sky)',
          'sky-deep': 'var(--brand-sky-deep)',
          'sky-soft': 'var(--brand-sky-soft)',
        },
        surface: {
          canvas: 'var(--surface-canvas)',
          warm: 'var(--surface-warm)',
          card: 'var(--surface-card)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'retail-sm': '0 2px 10px -2px rgba(86, 49, 22, 0.06)',
        'retail-md': '0 10px 28px -8px rgba(86, 49, 22, 0.10)',
        'retail-lg': '0 20px 44px -14px rgba(86, 49, 22, 0.14)',
        'sticker': '0 4px 0 0 rgba(86, 49, 22, 0.92)',
      },
    },
  },
  plugins: [],
};

export default config;
