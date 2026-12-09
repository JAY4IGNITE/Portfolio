import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    react(),
  ],
  base: '/',
  server: {
    watch: {
      ignored: ['**/*.pdf'],
    },
    proxy: {
      '/api/codechef': {
        target: 'https://codeindex.vercel.app',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
