import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// Config nettoyée : on a enlevé les branchements propres à l'éditeur Webild
// (sandbox, rapport de rendu, ancres d'édition visuelle) qui ne servaient
// qu'à leur éditeur et empêchaient `pnpm dev` de bien marcher en local.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
  },
  build: {
    // La librairie 3D (three.js) est volontairement dans un fichier à part,
    // chargé seulement sur desktop.
    chunkSizeWarningLimit: 800,
  },
})
