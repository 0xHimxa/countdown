/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        cyber: {
          bg:      '#0a0b0f',
          panel:   '#0f1117',
          card:    '#13161e',
          border:  '#1e2433',
          glow:    '#00d4ff',
          cyan:    '#00d4ff',
          purple:  '#7c3aed',
          pink:    '#ec4899',
          green:   '#10b981',
          amber:   '#f59e0b',
          red:     '#ef4444',
          muted:   '#4b5563',
          text:    '#e2e8f0',
          subtext: '#94a3b8',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.4s ease-out',
        'tick': 'tick 1s steps(1) infinite',
      },
      keyframes: {
        glow: {
          '0%':   { textShadow: '0 0 4px #00d4ff, 0 0 8px #00d4ff' },
          '100%': { textShadow: '0 0 8px #00d4ff, 0 0 20px #00d4ff, 0 0 40px #00d4ff' },
        },
        slideIn: {
          '0%':   { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        tick: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
