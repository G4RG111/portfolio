import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        garamond: ['var(--font-garamond)', 'EB Garamond', 'Georgia', 'serif'],
      },
      colors: {
        editorial: '#F6E27F',
      },
    },
  },
  plugins: [],
}

export default config
