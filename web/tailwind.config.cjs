module.exports = {
  content: [
    './src/app/**/*.{ts,tsx,js,jsx}',
    './src/components/**/*.{ts,tsx,js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "dark-blue": '#0B1120',
        "space-blue": '#1E40AF',
        "sentinel-green": '#22C55E',
        "alert-yellow": '#FACC15',
        "risk-red": '#EF4444'
      }
    }
  },
  plugins: [],
}
