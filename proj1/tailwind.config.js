/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Enable dark mode using the 'class' strategy
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#3b82f6', // Example color for primary-500
          600: '#2563eb', // Example color for bg-primary-600
          700: '#1d4ed8', // Example color for bg-primary-700
        },
        gray: {
          600: '#4b5563', // Example color for dark:border-gray-600
        },
        background: '#f8fafc', // Example color for bg-background
        foreground: '#1f2937', // Example color for text-foreground
      },
    },
  },
  plugins: [],
}
