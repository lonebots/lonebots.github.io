const typographyPlugin = require('@tailwindcss/typography');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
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
  },
  plugins: [
    typographyPlugin,
  ],
};
