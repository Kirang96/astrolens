/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: '#0A0A1A',
        primary: '#7B2FBE',
        accent: '#FFD700',
        card: 'rgba(255,255,255,0.05)',
        text: '#F0E6FF'
      }
    },
  },
  plugins: [],
}
