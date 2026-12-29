import type { Config } from 'tailwindcss'

/** Colour carries meaning: `idea` (yellow) marks an idea, `live` (green) marks something that is live. Use them for nothing else. */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.ts'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', sm: '2rem', lg: '3rem' }, screens: { '2xl': '1240px' } },
    extend: {
      colors: {
        canvas: '#F5F7F9',
        surface: '#FFFFFF',
        ink: { DEFAULT: '#11161D', muted: '#55606E', soft: '#2B3746' },
        line: { DEFAULT: '#DDE3E9', strong: '#C5CED8' },
        slate: { 1: '#E6EBF0', 2: '#CBD6E1', 3: '#93A2B1', 4: '#3B4A5C' },
        idea: '#FFC93C',
        live: '#0B7A3E',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      borderRadius: { panel: '14px', control: '10px' },
      maxWidth: { read: '62ch' },
    },
  },
  plugins: [],
}
export default config
