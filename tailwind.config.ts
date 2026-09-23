import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // Warm near-black. Navbar on scroll, footer, dark bands, body text on cream.
        ink: '#1A1612',
        // Body text on cream. Softer than ink — less press-release, more letterhead.
        'ink-soft': '#3D332A',
        // Main light-surface background — warm cream.
        bone: '#F2EBDD',
        // Deeper cream for alternating sections and card tints.
        sand: '#E8DFCD',
        // Mid warm neutral — pill accents, rules that need presence.
        taupe: '#B9A482',
        // Darker warm brown — accent bands, pull-quote backgrounds.
        clay: '#8C7252',
        // Hairline color, warm-toned to replace the old cool silver.
        silver: '#B5A794',
        // Muted brick for form validation errors. The palette has no red, and
        // clay text on bone is too low-contrast (≈3.9:1) for small error copy.
        brick: '#8A3A2B'
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        'serif-he': ['var(--font-frank)', 'Georgia', 'serif'],
        'sans-he': ['var(--font-noto-he)', 'system-ui', 'sans-serif']
      },
      letterSpacing: {
        'widest-plus': '0.22em'
      },
      maxWidth: {
        'prose-tight': '680px'
      },
      borderRadius: {
        // Sharp, formal corner — used on buttons, images, and cards sitewide
        // to match the Playfair-led type. Intentionally minimal, not pill.
        sharp: '3px'
      }
    }
  },
  plugins: []
};

export default config;
