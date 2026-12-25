/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: {
          DEFAULT: '#E07A5F',
          50: '#FDF3F0',
          100: '#FBE4DD',
          200: '#F4C1B1',
          300: '#EC9D86',
          400: '#E07A5F',
          500: '#C85F45',
        },
        peach: {
          DEFAULT: '#F9D5BD',
          50: '#FEF9F4',
          100: '#FDEEE1',
          200: '#F9D5BD',
          300: '#F2A679',
        },
        sage: {
          DEFAULT: '#84A98C',
          50: '#F3F7F4',
          100: '#E6EFE8',
          200: '#CADBC8',
          300: '#84A98C',
          400: '#5F8467',
        },
        linen: {
          DEFAULT: '#FCF7F0',
          50: '#FFFFFF',
          100: '#FCF7F0',
          200: '#F5ECE0',
        },
        espresso: {
          DEFAULT: '#2D2422',
          700: '#4A3C38',
          800: '#2D2422',
          900: '#1B1514',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        handwriting: ['Kalam', 'cursive'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'sparkle': 'sparkle 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSubtle: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.85' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        }
      }
    },
  },
  plugins: [],
}
