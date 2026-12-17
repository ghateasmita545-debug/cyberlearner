/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#F6F1E8',
          'bg-alt': '#EFE8DC',
          surface: '#FFFFFF',
          'surface-muted': '#FBF8F3',
          brown: '#3B2F2A',
          'brown-muted': '#7A6A60',
          'brown-soft': '#A89A90',
          blue: '#2E7BF6',
          'blue-dark': '#1F5FCC',
          'blue-soft': '#E8F1FE',
          red: '#E05A47',
          'red-soft': '#FBEAE8',
          border: '#E5DCD0',
          'border-dark': '#D6CABB',
        },
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Segoe UI"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(59, 47, 42, 0.04), 0 6px 16px rgba(59, 47, 42, 0.04)',
        'card-hover': '0 2px 4px rgba(59, 47, 42, 0.06), 0 10px 24px rgba(59, 47, 42, 0.08)',
      },
    },
  },
  plugins: [],
}
