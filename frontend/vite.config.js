import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,                 // allow external connections
    allowedHosts: ['*'],        // allow Replit *.replit.dev dynamic domains
    port: 5000,
    strictPort: false
  }
})