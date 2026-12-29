import type { Config } from 'tailwindcss'

/** The Network's palette: near-black with a hint of green, fog, and one colour per cluster. */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.ts', './content/**/*.ts'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2.5rem' }, screens: { '2xl': '1320px' } },
    extend: {
      colors: {
        void: '#05080A',
        fog: '#0B1215',
        line: { DEFAULT: '#1F2A2E', strong: '#2C3B40' },
        ink: { DEFAULT: '#E7E5E4', muted: '#A8A29E', faint: '#78716C' },
        fe: '#3B82F6',
        be: '#34D399',
        ai: '#FB923C',
        fo: '#A78BFA',
        hub: '#F5F5F4',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      borderRadius: { panel: '8px' },
    },
  },
  plugins: [],
}
export default config
