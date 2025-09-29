import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080', // твой Spring Boot
        changeOrigin: true,
        // если на бэке /api уже есть — переписывать не надо
        // rewrite: (path) => path.replace(/^\/api/, '/api'),
      },
    },
  },
})
