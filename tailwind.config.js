/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0a0c',
          800: '#12121a',
          700: '#1c1c2b',
        },
        accent: {
          primary: '#00f2ff', 
          secondary: '#bc13fe', 
          success: '#00ff9f',
          warning: '#ffcc00',
          danger: '#ff4d4d',
        }
      },
      backgroundImage: {
        'cyber-grid': "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')",
      },
      boxShadow: {
        'cyber': '0 0 15px rgba(0, 242, 255, 0.3), 0 0 5px rgba(0, 242, 255, 0.5)',
        'glow': '0 0 20px rgba(188, 19, 254, 0.4)',
      }
    },
  },
  plugins: [],
}
