import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const port = Number(process.env.PORT) || 5173

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(path.dirname(fileURLToPath(import.meta.url)), './src'),
      '@assets': path.resolve(path.dirname(fileURLToPath(import.meta.url)), './attached_assets')
    },
  },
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