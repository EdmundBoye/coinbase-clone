/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'cb-blue': '#0052FF',
        'cb-blue-dark': '#0039B3',
        'cb-blue-light': '#1A6BFF',
        'cb-dark': '#0A0B0D',
        'cb-dark-2': '#14161A',
        'cb-dark-3': '#1E2026',
        'cb-gray': '#5B616E',
        'cb-gray-light': '#98A1B2',
        'cb-border': '#2C2F36',
        'cb-green': '#05B169',
        'cb-red': '#F45532',
      },
      fontFamily: {
        'coinbase': ['Coinbase Display', 'Haas Grot Display', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
        'sans': ['Coinbase Text', 'Haas Grot Text', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
