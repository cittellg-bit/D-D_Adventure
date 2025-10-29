/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /* brass/dark gold accent */
        input: "var(--color-input)", /* light parchment */
        ring: "var(--color-ring)", /* brass/dark gold */
        background: "var(--color-background)", /* deep rich brown */
        foreground: "var(--color-foreground)", /* dark ink/sepia brown */
        primary: {
          DEFAULT: "var(--color-primary)", /* dark gold/brass */
          foreground: "var(--color-primary-foreground)", /* light parchment */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* lighter gold */
          foreground: "var(--color-secondary-foreground)", /* dark background */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* dark red */
          foreground: "var(--color-destructive-foreground)", /* light parchment */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* yellow parchment */
          foreground: "var(--color-muted-foreground)", /* lighter ink */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* dark gold/brass */
          foreground: "var(--color-accent-foreground)", /* light parchment */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* light parchment */
          foreground: "var(--color-popover-foreground)", /* dark ink */
        },
        card: {
          DEFAULT: "var(--color-card)", /* light parchment/aged beige */
          foreground: "var(--color-card-foreground)", /* dark ink/sepia brown */
        },
        success: {
          DEFAULT: "var(--color-success)", /* forest green */
          foreground: "var(--color-success-foreground)", /* light parchment */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* lighter gold */
          foreground: "var(--color-warning-foreground)", /* dark text */
        },
        error: {
          DEFAULT: "var(--color-error)", /* dark red */
          foreground: "var(--color-error-foreground)", /* light parchment */
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        'heading': ['Cinzel', 'serif'], /* Ancient/classical serif for headings */
        'body': ['Crimson Text', 'serif'], /* Readable serif for body text */
        'pirate': ['Pirata One', 'cursive'], /* Pirate-style display font */
        'caption': ['Special Elite', 'monospace'], /* Typewriter style for captions */
        'mono': ['Special Elite', 'monospace'], /* Typewriter style for monospace */
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      boxShadow: {
        'gaming-sm': '0 2px 4px rgba(163, 102, 0, 0.2)',
        'gaming-md': '0 4px 12px rgba(163, 102, 0, 0.25)',
        'gaming-lg': '0 8px 24px rgba(163, 102, 0, 0.3)',
      },
      animation: {
        'pulse-soft': 'pulse-soft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': {
            opacity: '1',
          },
          '50%': {
            opacity: '0.7',
          },
        },
      },
      backdropBlur: {
        'gaming': '8px',
      },
      transitionTimingFunction: {
        'gaming': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
        '500': '500ms',
        '800': '800ms',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}