import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F2EFE6',
        ink: '#101010',
        deep: '#050505',
        crimson: '#D10D2F',
        muted: '#96938D',
      },
      fontFamily: {
        techno: ['"Zen Dots"', 'sans-serif'],
        brush: ['"Rock Salt"', 'cursive'],
        kanji: ['"Yuji Boku"', 'serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config
