/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#705d00",
        "primary-container": "#ffd700",
        "primary-fixed": "#ffe16d",
        "primary-fixed-dim": "#e9c400",
        "on-primary": "#ffffff",
        "on-primary-container": "#705e00",
        "on-primary-fixed": "#221b00",
        "on-primary-fixed-variant": "#544600",
        "inverse-primary": "#e9c400",

        "secondary": "#5f5e5e",
        "secondary-container": "#e2dfde",
        "secondary-fixed": "#e5e2e1",
        "secondary-fixed-dim": "#c8c6c5",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#636262",
        "on-secondary-fixed": "#1c1b1b",
        "on-secondary-fixed-variant": "#474746",

        "tertiary": "#5c5f60",
        "tertiary-container": "#d9dadb",
        "tertiary-fixed": "#e1e3e4",
        "tertiary-fixed-dim": "#c5c7c8",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#5d5f60",
        "on-tertiary-fixed": "#191c1d",
        "on-tertiary-fixed-variant": "#454748",

        "error": "#ba1a1a",
        "error-container": "#ffdad6",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",

        "surface": "#f9f9f9",
        "surface-bright": "#f9f9f9",
        "surface-dim": "#dadada",
        "surface-variant": "#e2e2e2",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f4f3f3",
        "surface-container": "#eeeeee",
        "surface-container-high": "#e8e8e8",
        "surface-container-highest": "#e2e2e2",
        "on-surface": "#1a1c1c",
        "on-surface-variant": "#4d4732",
        "inverse-surface": "#2f3131",
        "inverse-on-surface": "#f1f1f1",
        "surface-tint": "#705d00",

        "outline": "#7e775f",
        "outline-variant": "#d0c6ab",
        "background": "#f9f9f9",
        "on-background": "#1a1c1c"
      },
      fontFamily: {
        'h1': ['IBM Plex Sans', 'sans-serif'],
        'h2': ['IBM Plex Sans', 'sans-serif'],
        'h3': ['IBM Plex Sans', 'sans-serif'],
        'label-caps': ['IBM Plex Sans', 'sans-serif'],
        'mono-data': ['IBM Plex Mono', 'monospace'],
        'body-lg': ['Hanken Grotesk', 'sans-serif'],
        'body-md': ['Hanken Grotesk', 'sans-serif'],
        'body-sm': ['Hanken Grotesk', 'sans-serif'],
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px',
        'gutter': '24px',
        'margin-mobile': '16px',
        'margin-desktop': '32px'
      }
    },
  },
  plugins: [],
}
