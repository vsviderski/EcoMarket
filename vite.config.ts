import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages (project site): в CI задать VITE_BASE_PATH=/имя-репо/ (со слешами)
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  resolve: {
    alias: {
      $app: path.resolve(__dirname, 'src/app'),
    },
  },
})
