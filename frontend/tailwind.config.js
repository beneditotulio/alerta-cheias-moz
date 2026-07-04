/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        alerta: {
          verde: '#22c55e',
          amarelo: '#eab308',
          laranja: '#f97316',
          vermelho: '#ef4444',
        },
      },
    },
  },
  plugins: [],
};
