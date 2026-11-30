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
        // Burnished Gold primary accent (mapped to brand-* across components)
        brand: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#1a1204',
        },
        // True neutral obsidian & charcoal surfaces (eliminates navy-blue cast)
        slate: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#35353b',
          800: '#242429',
          850: '#17171b',
          900: '#101013',
          950: '#070709',
        },
        gold: {
          DEFAULT: '#f59e0b',
          light: '#fcd34d',
          muted: 'rgba(245, 158, 11, 0.25)',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'gold-sm': '0 0 0 1px rgba(245, 158, 11, 0.22), 0 4px 16px -4px rgba(0, 0, 0, 0.7)',
        'gold-md': '0 0 0 1px rgba(245, 158, 11, 0.35), 0 12px 32px -8px rgba(245, 158, 11, 0.12)',
      }
    },
  },
  plugins: [],
}
