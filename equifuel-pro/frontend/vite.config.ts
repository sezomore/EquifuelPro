import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(path.dirname(fileURLToPath(import.meta.url)), "./src"),
      "@assets": path.resolve(
        path.dirname(fileURLToPath(import.meta.url)),
        "./attached_assets",
      ),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5000,
  },
});
