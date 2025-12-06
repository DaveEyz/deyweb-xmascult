/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'xmas-red': '#D42424',
        'xmas-green': '#14532D',
        'snow': '#FDFBF7',
        'coal': '#1a1a1a',
        'telegram': '#0088cc',
      },
      fontFamily: {
        'display': ['Chewy', 'cursive'],
        'body': ['Patrick Hand', 'cursive'],
      },
      boxShadow: {
        'brutal': '6px 6px 0px 0px #000000',
        'brutal-lg': '10px 10px 0px 0px #000000',
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'shake': 'shake 2s ease-in-out infinite',
        'spin-slow': 'spin 15s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shake: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        }
      }
    },
  },
  plugins: [],
}
