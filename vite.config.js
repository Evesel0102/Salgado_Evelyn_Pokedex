import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Usa './' para que funcione tanto en localhost como en GitHub Pages
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
