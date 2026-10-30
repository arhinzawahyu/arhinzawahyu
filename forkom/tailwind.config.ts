import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0E62C4', dark: '#0B4C99', soft: '#E8F1FC' },
        accent: { DEFAULT: '#7C24CC', soft: '#F3E8FD' },
        ink: { DEFAULT: '#111827', muted: '#4B5563' },
        line: '#E5E7EB',
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      // 8pt grid
      spacing: { 18: '4.5rem', 22: '5.5rem', 26: '6.5rem' },
      maxWidth: { shell: '76rem' },
      fontSize: {
        display: ['clamp(2.75rem,7vw,5.5rem)', { lineHeight: '1.02', letterSpacing: '-0.04em' }],
        title: ['clamp(2rem,4.5vw,3.5rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    },
  },
  plugins: [],
} satisfies Config;
