/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', 
  content: ["./src/**/*.{html,js}"],
  theme: {
    'screens': {
      'xs':'0px',
      'sm': '640px',
      // => @media (min-width: 640px) { ... }

      'md': '768px',
      // => @media (min-width: 768px) { ... }

      'lg': '1024px',
      // => @media (min-width: 1024px) { ... }

      'xl': '1280px',
      // => @media (min-width: 1280px) { ... }

      '2xl': '1536px',
      // => @media (min-width: 1536px) { ... }
    },
    container: {
      center: true,
      padding: '2rem',
    },

    extend: {
      colors:{
        'primary': {
          DEFAULT: 'var(--primary-color)', // Base color
          '50': 'var(--primary-color-50)', // Lightest version
          '100': 'var(--primary-color-100)',
          '200': 'var(--primary-color-200)',
          '300': 'var(--primary-color-300)',
          '400': 'var(--primary-color-400)',
          '500': 'var(--primary-color-500)', // Standard version
          '600': 'var(--primary-color-600)',
          '700': 'var(--primary-color-700)',
          '800': 'var(--primary-color-800)',
          '900': 'var(--primary-color-900)'// Opaque version
        },
        'secondary': {
          DEFAULT: 'var(--secondary-color)', // Base color
          '50': 'var(--secondary-color-50)', // Lightest version
          '100': 'var(--secondary-color-100)',
          '200': 'var(--secondary-color-200)',
          '300': 'var(--secondary-color-300)',
          '400': 'var(--secondary-color-400)',
          '500': 'var(--secondary-color-500)', // Standard version
          '600': 'var(--secondary-color-600)',
          '700': 'var(--secondary-color-700)',
          '800': 'var(--secondary-color-800)',
          '900': 'var(--secondary-color-900)'// Opaque version
        },
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/line-clamp'),
    require('@tailwindcss/container-queries'),
  ],
}