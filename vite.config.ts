import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

const useHttps = false // set true if you want HTTPS frontend

export default defineConfig({
  plugins: [react()],
  base: './', // relative paths for assets
  server: {
    port: 3000,
    https: useHttps
      ? {
          key: fs.readFileSync(path.resolve(__dirname, 'certs/localhost-key.pem')),
          cert: fs.readFileSync(path.resolve(__dirname, 'certs/localhost.pem')),
        }
      : undefined,
    proxy: {
      // forward /api requests to ASP.NET backend (avoids CORS)
      '/api': {
        target: 'https://localhost:7001',
        changeOrigin: true,
        secure: false, // ignore self-signed cert in dev
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      input: path.resolve(__dirname, 'index.html'),
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
