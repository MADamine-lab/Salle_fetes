/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdf8ee',
          100: '#f8edce',
          200: '#f0d89a',
          300: '#e5be65',
          400: '#d4a43a',
          500: '#c9a84c',
          600: '#a8882d',
          700: '#7e641f',
          800: '#574417',
          900: '#362b0e'
        },
        ivory:     '#faf7f0',
        champagne: '#f2e4c4',
        cream:     '#f5edd6',
        sand:      '#e8d5b0',
        midnight:  '#3b2a14',
        ink:       '#1e1509'
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif']
      },
      boxShadow: {
        luxe:  '0 20px 60px rgba(59, 42, 20, 0.18)',
        glass: '0 12px 45px rgba(59, 42, 20, 0.15)'
      },
      backgroundImage: {
        'venue-radial': 'radial-gradient(circle at top, rgba(201,168,76,0.22), transparent 38%), radial-gradient(circle at bottom right, rgba(59,42,20,0.15), transparent 28%)'
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' }
        },
        shimmer: {
          '0%':   { backgroundPosition: '-120% 0' },
          '100%': { backgroundPosition: '120% 0' }
        }
      },
      animation: {
        floatSlow: 'floatSlow 7s ease-in-out infinite',
        shimmer:   'shimmer 2.4s linear infinite'
      }
    }
  },
  plugins: []
};
