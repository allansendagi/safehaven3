/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        secondary: 'var(--secondary)',
        accent: 'var(--accent)',
        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        paper: 'var(--paper)',
        'paper-2': 'var(--paper-2)',
        gold: 'var(--gold)',
        'gold-deep': 'var(--gold-deep)',
        muted: 'var(--muted)',
        'sh-dark': '#00171F',
        'sh-accent': '#ADEBFF',

      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        heading: ['var(--font-serif)'],
        serif: ['var(--font-serif)'],
        mono: ['var(--font-mono)'],
      },
    },
  },
  plugins: [],
}
