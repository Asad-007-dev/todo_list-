/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        'diamond-hover': '-5px 0 5px -3px rgba(255, 215, 0, 0.75)', // Adjust values as needed
      },
    },
  },
  plugins: [],
}
