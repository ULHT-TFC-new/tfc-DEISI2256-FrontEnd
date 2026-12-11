import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Os pedidos a /api vão para o backend; evita problemas de CORS e funciona no Codespaces
    proxy: {
      '/api': { target: 'http://localhost:8000', changeOrigin: true },
    },
  },
})