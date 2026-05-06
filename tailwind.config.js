/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#1D9E75',
          light: '#E1F5EE',
          mid: '#9FE1CB',
          dark: '#0F6E56',
        },
        canvas: '#F4F2EC',
        surface: '#FFFFFF',
        bg: '#FAFAF8',
        warn: { DEFAULT: '#FAEEDA', border: '#FAC775' },
        danger: { DEFAULT: '#FCEBEB', strong: '#E24B4A' },
      },
      borderColor: {
        DEFAULT: 'rgba(0,0,0,0.10)',
        strong: 'rgba(0,0,0,0.18)',
      },
      boxShadow: {
        sm: '0 1px 4px rgba(0,0,0,0.06), 0 0 0 0.5px rgba(0,0,0,0.08)',
        md: '0 4px 20px rgba(0,0,0,0.08), 0 0 0 0.5px rgba(0,0,0,0.08)',
        lg: '0 12px 40px rgba(0,0,0,0.10), 0 0 0 0.5px rgba(0,0,0,0.07)',
        pdf: '0 4px 24px rgba(0,0,0,0.10)',
      },
      animation: {
        'pulse-dot': 'pulseDot 2s infinite',
        'fade-up': 'fadeUp 0.5s ease both',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.8)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
