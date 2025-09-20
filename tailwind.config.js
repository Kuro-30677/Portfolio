/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563eb', // blue-600
        },
        accent: {
          DEFAULT: '#facc15', // yellow-400
        },
        white: '#ffffff',
      },
    },
  },
  plugins: [],
};
