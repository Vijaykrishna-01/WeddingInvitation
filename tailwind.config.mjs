/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#d4a847',
          600: '#b8860b',
          700: '#9a7209',
          800: '#7c5e08',
          900: '#5e4906',
        },
        ivory: '#f8f4ef',
        champagne: '#f7e7ce',
        maroon: {
          DEFAULT: '#6b1a1a',
          light: '#8b2020',
          dark: '#4a0f0f',
        },
        luxury: {
          black: '#0a0804',
          dark: '#12100d',
          card: '#1a1612',
        }
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['EB Garamond', 'Georgia', 'serif'],
        accent: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseGold: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        }
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #d4a847 0%, #f5d78e 50%, #b8860b 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0a0804 0%, #12100d 100%)',
        'maroon-gradient': 'linear-gradient(135deg, #6b1a1a 0%, #8b2020 100%)',
      }
    },
  },
  plugins: [],
};
