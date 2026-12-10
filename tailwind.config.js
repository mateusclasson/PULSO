/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        limepulso: {
          DEFAULT: '#D1FA68',
          hover: '#C1F442',
          dim: '#A8D636',
          glow: 'rgba(209, 250, 104, 0.18)',
        },
        darkbg: {
          DEFAULT: '#000000',
          card: '#0D0D10',
          elevated: '#16161B',
          border: '#26262E',
        }
      },
      fontFamily: {
        display: ['"Archivo Black"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
