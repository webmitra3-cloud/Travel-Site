/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#21354e',
        glacier: '#f7f2e8',
        alpine: '#1f4f78',
        ember: '#c7913f',
        pine: '#173553',
      },
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        float: '0 22px 48px -28px rgba(20, 35, 50, 0.35)',
      },
    },
  },
  plugins: [],
}
