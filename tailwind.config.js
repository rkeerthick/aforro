/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sidebar: {
          bg: '#1e1b4b',
          hover: '#312e81',
          active: '#4f46e5',
          text: '#a5b4fc',
          textActive: '#ffffff',
        },
      },
    },
  },
  plugins: [],
}
