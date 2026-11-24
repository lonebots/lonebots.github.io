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
      sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      serif: ['Georgia', 'Times New Roman', 'serif'],
    },
    fontSize: {
      body: ['1.05rem', '1.75'],
      small: ['0.85rem', '1.5'],
      meta: ['0.95rem', '1.5'],
      h1: ['1.65rem', '1.25'],
      h2: ['1.35rem', '1.25'],
      post: ['2.35rem', '1.12'],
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
