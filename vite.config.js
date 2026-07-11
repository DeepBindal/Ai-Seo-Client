import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { config } from 'dotenv'

config(); // Load .env variables

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    'process.env': process.env,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: 'ai-seo-front.pringoapps.com',
    port: 5173,
    allowedHosts: ['ai-seo-front.pringoapps.com', '0031-2401-4900-1c6f-e7f9-2926-cdbc-204-37c9.ngrok-free.app', '9f7c-2401-4900-1c2a-3bf4-c879-e178-8ef0-1444.ngrok-free.app'], // 👈 Add this line
  },
})
