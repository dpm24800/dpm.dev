import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // TailwindCSS

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()  // TailwindCSS
  ],
  server: {
    allowedHosts: [
      'claw-stem-operation.ngrok-free.dev'
    ]
  }
})