/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'beige': '#FDF5E6',
        'gold': '#D4AF37',
        'brown': {
          'DEFAULT': '#6B4F4B',
          'dark': '#4b3832'
        }
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
