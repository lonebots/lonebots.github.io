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
        'Inter Variable',
        'ui-sans-serif',
        'system-ui',
        '-apple-system',
        'BlinkMacSystemFont',
        'Segoe UI',
        'sans-serif',
      ],
      serif: ['Georgia', 'Times New Roman', 'serif'],
      cursive: ['Cedarville Cursive', 'cursive'],
    },
    fontSize: {
      caption: ['clamp(0.6875rem, 1.5vw, 0.75rem)', '1.5'],
      small: ['clamp(0.75rem, 1.6vw, 0.8125rem)', '1.5'],
      meta: ['clamp(0.8125rem, 1.7vw, 0.875rem)', '1.5'],
      nav: ['clamp(0.8125rem, 1.8vw, 0.9375rem)', '1.5'],
      reading: ['clamp(0.9375rem, 2vw, 1.0625rem)', '1.75'],
      brand: ['clamp(1.125rem, 2.2vw, 1.375rem)', '1.25'],
      body: ['clamp(0.9375rem, 1.8vw, 1.0625rem)', '1.7'],
      lead: ['clamp(1rem, 2vw, 1.125rem)', '1.7'],
      section: ['clamp(1.125rem, 2.5vw, 1.375rem)', '1.3'],
      page: ['clamp(1.5rem, 4vw, 2rem)', '1.2'],
      display: ['clamp(1.875rem, 5vw, 2.625rem)', '1.1'],
      h1: ['clamp(1.75rem, 4vw, 2.25rem)', '1.2'],
      h2: ['clamp(1.25rem, 2.5vw, 1.5rem)', '1.25'],
      post: ['clamp(1.75rem, 4.5vw, 2.5rem)', '1.12'],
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
