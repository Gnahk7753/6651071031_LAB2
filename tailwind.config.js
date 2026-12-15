/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // C = 1 -> Emerald (#059669). "dam" dùng cho chữ/nút để đạt tương phản AA.
        chinh: { DEFAULT: '#059669', dam: '#047857', nhat: '#ECFDF5' },
      },
      fontFamily: { sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}