import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Orbitron', 'Rajdhani', 'system-ui', 'sans-serif'],
        body: ['Rajdhani', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        void: '#05070d',
        hull: '#0b111d',
        panel: '#101827',
        ember: '#ff7a18',
        plasma: '#18c8ff',
        frost: '#d9f7ff',
      },
      boxShadow: {
        hud: '0 0 0 1px rgba(24,200,255,.2), 0 0 30px rgba(24,200,255,.12)',
        ember: '0 0 0 1px rgba(255,122,24,.35), 0 0 32px rgba(255,122,24,.18)',
      },
      backgroundImage: {
        'radial-grid':
          'radial-gradient(circle at 20% 20%, rgba(24,200,255,.18), transparent 26%), radial-gradient(circle at 80% 0%, rgba(255,122,24,.16), transparent 28%), linear-gradient(135deg, #05070d 0%, #0a1020 48%, #05070d 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
