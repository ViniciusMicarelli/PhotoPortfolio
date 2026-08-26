import react from '@vitejs/plugin-react'
import { sites } from '@openai/sites-vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), sites()],
  // CameraScene is lazy-loaded, so Vite cannot always discover these deep
  // Three.js imports during its initial dependency scan. Pre-bundle them up
  // front to prevent an "Outdated Optimize Dep" response on first scroll.
  optimizeDeps: {
    include: [
      'three',
      'three/examples/jsm/loaders/GLTFLoader.js',
      'three/examples/jsm/libs/meshopt_decoder.module.js',
    ],
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
