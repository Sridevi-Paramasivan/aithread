/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // High premium cybersecurity dark theme palette
        cyber: {
          bg: '#0B0F19',
          card: '#161B26',
          border: '#242D3D',
          accent: '#00F0FF', // Cyan
          alert: '#FF0055', // Neon Pink/Red
          warning: '#FFB800', // Neon Orange/Yellow
          success: '#00E575', // Neon Green
          primary: '#6366F1', // Indigo
          secondary: '#475569',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
