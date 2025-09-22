import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const port = Number(process.env.PORT) || 5173
// Replit typically sets REPLIT_DOMAIN to the full preview host (e.g. a123...spock.replit.dev)
const replitHost = process.env.REPLIT_DOMAIN

// Build an allow list that includes the exact host if present.
// For older Vite versions that don't support boolean `allowedHosts: true`,
// we also include common suffixes as a fallback.
const allowList = [
  replitHost,           // exact dynamic host, e.g. a60766d8-...spock.replit.dev
  'localhost',
  '127.0.0.1',
  '.replit.dev',
  '.spock.replit.dev',
  '.repl.co'
].filter(Boolean)

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port,
    strictPort: false,

    // DEV-ONLY: try boolean if supported, else string array fallback
    // Many Vite 5 builds accept `true` = allow any host.
    // If your Vite doesn't, it will ignore boolean and use the array below.
    allowedHosts: true,
    // Fallback allow-list (Vite will use this if boolean isn't supported)
    // NOTE: Vite ignores unknown keys, so keeping both is safe.
    allowedHostsFallback: allowList,

    // Make HMR work via HTTPS proxy in Replit preview
    hmr: {
      protocol: 'wss',
      host: replitHost || undefined,
      clientPort: 443
    },

    // Proxy API to FastAPI backend on 8000 so only one public port is needed
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      }
    }
  },

  // Optional: help Vite generate absolute URLs that match the preview domain
  // (safe if replitHost is undefined)
  preview: {
    host: true,
    port,
    allowedHosts: true
  }
})