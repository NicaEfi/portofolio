/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Space Grotesk replaces the default sans stack
        sans: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        // Amber-gold accent — distinctive alternative to the common blue/violet
        accent: {
          DEFAULT: '#f59e0b',
          light: '#fbbf24',
          dark: '#d97706',
        },
      },
    },
  },
  plugins: [],
}
