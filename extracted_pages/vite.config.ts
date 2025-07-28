import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client/src"),
      "@/components": path.resolve(__dirname, "./client/src/components"),
      "@/lib": path.resolve(__dirname, "./client/src/lib"),
      "@/pages": path.resolve(__dirname, "./client/src/pages"),
    },
  },
  root: './client',
  build: {
    outDir: '../dist/public',
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    host: '0.0.0.0'
  }
})