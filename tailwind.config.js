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
        // Tempo-inspired color palette
        tempo: {
          black: '#0a0a0a',
          dark: '#111111',
          gray: {
            900: '#171717',
            800: '#1f1f1f',
            700: '#2a2a2a',
            600: '#3d3d3d',
            500: '#525252',
            400: '#737373',
            300: '#a3a3a3',
            200: '#d4d4d4',
            100: '#f5f5f5',
          },
          accent: '#000000', // Black accent (matching Tempo)
          accentHover: '#171717',
          accentLight: '#ffffff', // White for dark mode accent
          success: '#22c55e',
          error: '#ef4444',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
