import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import telecommande from './scripts/vite-plugin-telecommande.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    telecommande(), // télécommande sur téléphone : remote.html (voir README)
  ],
  build: {
    rolldownOptions: {
      input: { main: 'index.html', remote: 'remote.html' },
    },
  },
})
