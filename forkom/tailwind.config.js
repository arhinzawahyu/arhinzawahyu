/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ice: '#F8FAFC',
        frost: '#F1F5F9',
        ink: '#0B0F19',
        slate2: '#64748B',
        muted2: '#94A3B8',
        brand: '#0066FF',
        violet2: '#7928CA',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        glass: '22px',
        panel: '18px',
        control: '10px',
      },
      boxShadow: {
        glass:
          '0 20px 40px -15px rgba(0,82,255,0.10), 0 1px 3px rgba(15,23,42,0.05)',
        lift:
          '0 24px 48px -18px rgba(0,82,255,0.16), 0 2px 6px rgba(15,23,42,0.05)',
        brand: '0 12px 28px -10px rgba(0,102,255,0.55), inset 0 1px 0 rgba(255,255,255,0.35)',
      },
      keyframes: {
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(3%, -4%, 0) scale(1.06)' },
        },
        driftSlow: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1.04)' },
          '50%': { transform: 'translate3d(-4%, 3%, 0) scale(0.97)' },
        },
        pingSoft: {
          '0%': { transform: 'scale(1)', opacity: '0.5' },
          '80%,100%': { transform: 'scale(2.6)', opacity: '0' },
        },
      },
      animation: {
        drift: 'drift 24s ease-in-out infinite',
        'drift-slow': 'driftSlow 30s ease-in-out infinite',
        'ping-soft': 'pingSoft 2.6s cubic-bezier(0,0,0.2,1) infinite',
      },
    },
  },
  plugins: [],
}
