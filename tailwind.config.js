const c = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Light/dark values live in CSS variables (src/index.css).
      colors: {
        ink: c('ink'),
        muted: c('muted'),
        paper: c('paper'),
        card: c('card'),
        line: c('line'),
        ieeeBlue: c('ieee-blue'),
        ieeeAmber: c('ieee-amber'),
        tint: c('tint'),
      },
      fontFamily: {
        heading: ['Merriweather', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
