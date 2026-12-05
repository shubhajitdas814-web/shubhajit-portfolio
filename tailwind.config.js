/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0C0C0C',
        charcoal: {
          DEFAULT: '#141418',
          light: '#1B1B22',
          border: '#262632',
        },
        lavender: '#E9D5FF',
        violetAccent: '#8B5CF6',
        purpleAccent: '#A855F7',
        magentaAccent: '#D946EF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
