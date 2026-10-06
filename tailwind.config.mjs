/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        serif: ['Vollkorn', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        // Page tokens swap under .dark via CSS variables in global.css.
        page: 'var(--page)',
        'page-2': 'var(--page-2)',
        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        hair: 'var(--hair)',
        slate: 'var(--slate)',
        'slate-deep': 'var(--slate-deep)',
        'on-slate': '#ffffff',
        sage: 'var(--sage)',
        'sage-tint': 'var(--sage-tint)',
        orange: '#e8792b',
        'orange-deep': '#c9621c',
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
      boxShadow: {
        lift: '0 2px 6px rgba(31, 42, 51, 0.12), 0 12px 32px rgba(31, 42, 51, 0.16)',
      },
      typography: () => ({
        DEFAULT: {
          css: {
            color: 'var(--ink)',
            fontSize: '1.0625rem',
            lineHeight: '1.65',
            a: {
              color: 'var(--slate)',
              '&:hover': { color: 'var(--slate-deep)' },
            },
            'h1, h2, h3, h4': {
              color: 'var(--ink)',
              fontFamily: 'Vollkorn, Georgia, serif',
              fontWeight: '700',
            },
            blockquote: {
              fontFamily: 'Vollkorn, Georgia, serif',
              fontStyle: 'italic',
              borderLeftWidth: '1px',
              borderLeftColor: 'var(--hair)',
              color: 'var(--ink)',
            },
            code: {
              color: 'var(--ink)',
              backgroundColor: 'var(--page-2)',
              padding: '0.2em 0.4em',
              borderRadius: '0.25rem',
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
