/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF893C',
        secondary: '#7D431F',
        placeholder: '#8E8E8E',
        background: '#F1E6DC',
        accentRed: '#EE2A2A',
        white: '#FFFFFF',
        blackText: '#242323',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      fontSize: {
        xs: '10px',
        sm: '12px',
        base: '14px',
        md: '16px',
        lg: '18px',
        xl: '24px',
        '2xl': '32px',
        '4xl': '40px',
      },
      spacing: {
        '60': '60px',
        '28': '28px',
        '20': '20px',
        '16': '16px',
        '12': '12px',
        '8': '8px',
      },
    },
    screens: {
      mobile: '360px',
      desktop: '1280px',
    }
  },
  plugins: [],
}
