import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // '@/...' aponta para a pasta src (o shadcn e a liquid-glass usam esse atalho)
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
