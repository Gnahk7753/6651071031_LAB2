
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  base: '/6651071031_LAB2/',
  
  test: {
    environment: 'jsdom',
  },
})