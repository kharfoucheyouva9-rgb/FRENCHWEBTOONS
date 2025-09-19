import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev proxy to local backend; in prod, use VITE_API_URL
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:4000'
    }
  }
})
