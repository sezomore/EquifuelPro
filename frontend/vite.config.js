import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const port = Number(process.env.PORT) || 5173

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port,
    strictPort: false,
    // Allow Replit dynamic hosts
    allowedHosts: [
      '.replit.dev',
      '.spock.replit.dev',
      '.repl.co',
      'localhost',
      '127.0.0.1'
    ],
    hmr: {
      protocol: 'wss',
      host: process.env.REPLIT_DOMAIN || undefined,
      clientPort: 443
    },
    // Proxy the backend so the preview only needs the frontend port
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      }
    }
  }
})