import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'russian': '#e74c3c',
        'ukrainian': '#3498db',
        'contested': '#f39c12',
        'header-bg': '#2c3e50',
      },
      animation: {
        pulse: 'pulse 2s infinite',
      }
    },
  },
  plugins: [],
}
export default config