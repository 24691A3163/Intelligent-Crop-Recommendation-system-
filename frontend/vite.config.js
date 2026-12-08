import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH || (process.env.GITHUB_ACTIONS ? '/Intelligent-Crop-Recommendation-system-/' : '/'),
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    host: true
  }
})
