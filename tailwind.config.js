/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // TODO: replace these with the exact hex values from your Figma file
        primary: {
          light: '#E8F5E9',
          DEFAULT: '#2E7D32',
          dark: '#1B5E20',
        },
        accent: '#F9A825',
        surface: '#F5F5F0',
        ink: '#1F2A24',
        muted: '#6B7A70',
      },
      fontFamily: {
        // TODO: swap for the actual Figma fonts (e.g. Poppins, Inter, etc.)
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '1rem',
      },
      boxShadow: {
        card: '0 4px 14px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}
