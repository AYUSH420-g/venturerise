/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#115cfa',
          hover: '#044fed',
          light: '#e0e9ff',
        },
        lime: {
          DEFAULT: '#b1f520',
          hover: '#a4e813',
          light: '#eaffc4',
        },
        dark: {
          DEFAULT: '#101213',
          surface: '#101213',
          card: '#16181b',
          border: '#24272b',
        },
        brand: {
          blue: '#115cfa',
          blueHover: '#044fed',
          navy: '#101213',
          lime: '#b1f520',
          ice: '#e0e9ff',
          body: '#606470',
          darkText: '#101213',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        'btn': '0 8px 24px rgba(17, 92, 250, 0.28)',
        'btn-lime': '0 8px 24px rgba(177, 245, 32, 0.28)',
        'card': '0 10px 30px -10px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
