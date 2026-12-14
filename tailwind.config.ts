import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg:      '#111a15',
          surface: '#18241d',
          border:  '#293b30',
          text:    '#dce3dc',
          muted:   '#849689',
          heading: '#f0f4ef',
        },
        cream: {
          DEFAULT: '#eae6df',
          surface: '#f4f1eb',
          border:  '#d4cec3',
          text:    '#2d332e',
          muted:   '#6e756e',
          heading: '#141c17',
        },
        amber: {
          DEFAULT: '#b5924c',
          hover:   '#96773a',
          light:   '#e5d09c',
        },
        tier: {
          budget:   '#4f8562',
          mid:      '#7c7747',
          niche:    '#b5924c',
          luxury:   '#6c5b7b',
          clone:    '#4c7b85',
          designer: '#666b68',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
        body:    ['var(--font-body)', 'system-ui', 'sans-serif'],
        serif:   ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans:    ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neu-dark':       'var(--neu-dark-raised)',
        'neu-dark-sm':    'var(--neu-dark-raised-sm)',
        'neu-dark-inset': 'var(--neu-dark-inset)',
        'neu-cream':      'var(--neu-cream-raised)',
        'neu-cream-sm':   'var(--neu-cream-raised-sm)',
        'neu-cream-inset':'var(--neu-cream-inset)',
      },
    },
  },
  plugins: [],
}

export default config
