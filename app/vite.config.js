import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' — чтобы сайт работал на GitHub Pages из любой подпапки
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
