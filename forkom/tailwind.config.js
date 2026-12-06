/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        abyss: '#05070E',
        void: '#090D1A',
        glass: 'rgba(13, 18, 36, 0.65)',
        cyan: { DEFAULT: '#00A3FF', deep: '#0052FF' },
        violet: { DEFAULT: '#9D00FF', hot: '#E000FF' },
        silver: '#94A3B8',
        dim: '#64748B',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        glass: '20px',
        panel: '16px',
        control: '10px',
      },
      boxShadow: {
        glass: 'inset 0 1px 0 0 rgba(255,255,255,0.08), 0 24px 60px -24px rgba(0,0,0,0.9)',
        cyan: '0 0 24px -4px rgba(0,163,255,0.45)',
        violet: '0 0 24px -4px rgba(157,0,255,0.45)',
      },
      backgroundImage: {
        'rim-cyan': 'linear-gradient(135deg, rgba(0,163,255,0.55), rgba(157,0,255,0.25))',
      },
      keyframes: {
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(4%, -6%, 0) scale(1.08)' },
        },
        driftSlow: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1.05)' },
          '50%': { transform: 'translate3d(-5%, 4%, 0) scale(0.95)' },
        },
        pingSoft: {
          '0%': { transform: 'scale(1)', opacity: '0.7' },
          '80%,100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        drift: 'drift 22s ease-in-out infinite',
        'drift-slow': 'driftSlow 28s ease-in-out infinite',
        'ping-soft': 'pingSoft 2.4s cubic-bezier(0,0,0.2,1) infinite',
        'spin-slow': 'spinSlow 14s linear infinite',
      },
    },
  },
  plugins: [],
}
