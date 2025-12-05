/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    fontFamily: {
      'sans': ['Playfair Display', 'serif'],
      'serif': ['Playfair Display', 'serif'],
      'mono': ['Orbitron', 'monospace'],
      'orbitron': ['Orbitron', 'monospace'],
      'playfair': ['Playfair Display', 'serif'],
      'montserrat': ['Montserrat', 'sans-serif'],
      'poppins': ['Poppins', 'sans-serif'],
      'roboto': ['Roboto', 'sans-serif'],
      'lato': ['Lato', 'sans-serif'],
      'raleway': ['Raleway', 'sans-serif'],
      'oswald': ['Oswald', 'sans-serif'],
      'dancing': ['Dancing Script', 'cursive'],
    },
    extend: {
    },
  },
  plugins: [],
};
