/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8C84A',
          dark: '#B8961F',
          muted: '#C9A227',
        },
        navy: {
          DEFAULT: '#0A0E1A',
          light: '#111827',
          mid: '#0D1525',
          deep: '#060810',
        },
        cream: {
          DEFAULT: '#F5F0E8',
          light: '#FAF7F2',
          dark: '#E8E0D0',
        },
        charcoal: {
          DEFAULT: '#1A1F2E',
          light: '#242938',
          dark: '#12161F',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #E8C84A 50%, #B8961F 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0A0E1A 0%, #111827 100%)',
        'hero-overlay': 'linear-gradient(180deg, rgba(6,8,16,0.55) 0%, rgba(10,14,26,0.80) 60%, rgba(10,14,26,0.97) 100%)',
      },
      boxShadow: {
        'gold': '0 0 20px rgba(212,175,55,0.25)',
        'gold-lg': '0 0 40px rgba(212,175,55,0.3)',
        'glass': '0 8px 32px rgba(0,0,0,0.5)',
        'card': '0 4px 24px rgba(0,0,0,0.6)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'shimmer': 'shimmer 2.5s infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
}
