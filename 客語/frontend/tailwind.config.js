/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { ink: '#17352e', leaf: '#1d705b', mint: '#e5f3e8', paper: '#f6f7f2' }, fontFamily: { sans: ['Inter', 'Noto Sans TC', 'sans-serif'] } } },
  plugins: [],
}
