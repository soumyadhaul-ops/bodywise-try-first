/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF9F6',
        ink: '#242424',
        muted: '#77736D',
        olive: '#78816A',
        'olive-dark': '#5F6753',
        beige: '#E9E3D9',
        border: '#E7E5E0',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
