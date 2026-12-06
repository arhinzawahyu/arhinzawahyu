/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F4F3EE',
        surface: '#FBFAF6',
        card: '#FDFDFB',
        ink: '#171A1F',
        secondary: '#565B64',
        muted: '#8B9099',
        hairline: 'rgba(23, 26, 31, 0.09)',
        accent: '#1B46C2',
        'accent-soft': '#E6E9F6',
        good: '#2C6E4F',
        bad: '#A33B32',
      },
      fontFamily: {
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: '14px',
        control: '8px',
      },
      boxShadow: {
        pop: '0 1px 2px rgba(23,26,31,0.04), 0 12px 32px -12px rgba(23,26,31,0.18)',
      },
    },
  },
  plugins: [],
}
