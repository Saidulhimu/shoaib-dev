/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 14px 34px -8px rgba(14, 165, 233, 0.16), 0 4px 12px rgba(15, 23, 42, 0.05)',
        'sky-btn': '0 8px 20px -4px rgba(14, 165, 233, 0.42)',
        'dark-card': '0 8px 32px -8px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
