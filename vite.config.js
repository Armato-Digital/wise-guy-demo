import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // base must match your GitHub repo name exactly, e.g. /wise-guy-demo/
  // Change this before deploying if you use a different repo name.
  base: '/wise-guy-demo/',
  plugins: [react(), tailwindcss()],
})
