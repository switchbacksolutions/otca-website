/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Atkinson Hyperlegible', 'system-ui', 'sans-serif'],
        display: ['Routed Gothic Wide', 'Routed Gothic', 'sans-serif'],
        draft: ['Routed Gothic', 'sans-serif'],
        label: ['Routed Gothic Narrow', 'Routed Gothic', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        // Sheet tokens swap under .dark via CSS variables in global.css.
        sheet: 'var(--sheet)',
        'sheet-2': 'var(--sheet-2)',
        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        canal: 'var(--canal)',
        'canal-deep': 'var(--canal-deep)',
        'canal-tint': 'var(--canal-tint)',
        'on-canal': 'var(--on-canal)',
        flag: '#f26b1d',
        'flag-deep': '#c9520f',
        grass: '#d9b24a',
        'grass-deep': '#a8862a',
        brand: {
          50:  '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
      },
      borderWidth: {
        rule: '1.5px',
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: 'var(--ink)',
            a: {
              color: 'var(--canal)',
              '&:hover': {
                color: 'var(--canal-deep)',
              },
            },
            'h1, h2, h3, h4': {
              color: 'var(--ink)',
            },
            code: {
              color: theme('colors.brand.700'),
              backgroundColor: theme('colors.brand.50'),
              padding: '0.2em 0.4em',
              borderRadius: '0.25rem',
            },
          },
        },
        dark: {
          css: {
            color: 'var(--ink)',
            a: {
              color: 'var(--canal)',
              '&:hover': {
                color: 'var(--canal-deep)',
              },
            },
            'h1, h2, h3, h4': {
              color: 'var(--ink)',
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
