/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nature: {
          50: '#f2fbf5',
          100: '#e1f7e9',
          200: '#c5eed4',
          300: '#97deb5',
          400: '#63c590',
          500: '#3aa970',
          600: '#2c8959',
          700: '#256d48',
          800: '#21563b',
          900: '#1b4732',
          950: '#0d271b',
        },
        maritime: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#b9dffe',
          300: '#7cc3fd',
          400: '#36a4fa',
          500: '#0c87eb',
          600: '#026bc9',
          700: '#0355a2',
          800: '#074885',
          900: '#0c2340',
          950: '#08172c',
        },
        earth: {
          50: '#fdfbf7',
          100: '#f8f4eb',
          200: '#efe6d3',
          300: '#e2d3b4',
          400: '#cfb98d',
          500: '#be9f6b',
          600: '#ad8753',
          700: '#8a6840',
          800: '#6f5437',
          900: '#5a452f',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
