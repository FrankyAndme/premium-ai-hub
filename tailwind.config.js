/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          black: '#0a0a0b',
          dark: '#121214',
          accent: '#00f2ff',
          purple: '#bc13fe',
          gray: '#2a2a2e',
        },
      },
      backgroundImage: {
        'premium-gradient': 'linear-gradient(135deg, #00f2ff 0%, #bc13fe 100%)',
      }
    },
  },
  plugins: [],
}
