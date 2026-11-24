import typographyPlugin from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export const content = ['./src/**/*.{js,jsx}'];
export const theme = {
  extend: {
    width: {
      shell: '760px',
      'post-shell': '680px',
      index: '220px',
    },
    maxWidth: {
      prose: '62ch',
      shell: '760px',
      'post-shell': '680px',
    },
    spacing: {
      18: '4.5rem',
      22: '5.5rem',
      'index-gap': '2.25rem',
    },
    gridTemplateColumns: {
      list: 'minmax(0, 1fr) auto',
    },
    fontFamily: {
      sans: [
        'Geist Sans',
        'ui-sans-serif',
        'system-ui',
        '-apple-system',
        'BlinkMacSystemFont',
        'Segoe UI',
        'sans-serif',
      ],
      serif: ['Georgia', 'Times New Roman', 'serif'],
    },
    fontSize: {
      caption: ['0.75rem', '1.5'],
      small: ['0.875rem', '1.5'],
      meta: ['1rem', '1.5'],
      nav: ['1.125rem', '1.5'],
      reading: ['1.25rem', '1.75'],
      brand: ['1.875rem', '1.25'],
      body: ['1.125rem', '1.7'],
      lead: ['1.25rem', '1.7'],
      section: ['1.625rem', '1.25'],
      page: ['2.25rem', '1.25'],
      display: ['3rem', '1.12'],
      h1: ['2.25rem', '1.25'],
      h2: ['1.625rem', '1.25'],
      post: ['3rem', '1.12'],
    },
    screens: {
      mobile: '600px',
      index: '1304px',
    },
    colors: {
      bg: 'var(--clr-bg)',
      'bg-alt': 'var(--clr-bg-alt)',
      fg: 'var(--clr-fg)',
      'fg-alt': 'var(--clr-fg-alt)',
      'fg-muted': 'var(--clr-fg-muted)',
      primary: 'var(--clr-primary)',
      'primary-hover': 'var(--clr-primary-hover)',
      border: 'var(--clr-border)',
    },
    keyframes: {
      'dot-bounce': {
        '0%, 60%, 100%': { transform: 'translateY(0)' },
        '30%': { transform: 'translateY(-10px)' },
      },
    },
    animation: {
      'dot-bounce': 'dot-bounce 0.8s ease-in-out infinite',
    },
  },
};
export const plugins = [typographyPlugin];
