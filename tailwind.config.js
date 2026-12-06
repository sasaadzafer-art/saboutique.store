/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          50: '#faf8f5',
          100: '#f4efe8',
          200: '#e7dcce',
          300: '#d7c2ad',
          400: '#c4a487',
          500: '#b88e68',
          600: '#a67753',
          700: '#865c41',
          800: '#6d4c38',
          900: '#583e30',
        },
        gold: {
          light: '#f5e7c8',
          DEFAULT: '#c5a059',
          dark: '#9a752b',
        },
        dark: {
          DEFAULT: '#0f0f11',
          card: '#161619',
          border: '#26262b',
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'serif'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
