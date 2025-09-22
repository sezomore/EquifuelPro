import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    strictPort: false,

    // Allow Replit's dynamic preview domains
    // Leading dot = any subdomain
    allowedHosts: [
      '.replit.dev',
      '.spock.replit.dev',
      '.repl.co',
      'localhost',
      '127.0.0.1'
    ],

    // Stabilize HMR over Replit's HTTPS proxy
    hmr: {
      protocol: 'wss',
      host: process.env.REPLIT_DOMAIN || undefined,
      clientPort: 443
    }
  }
})