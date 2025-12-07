import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: 'https://fudogodmod-lab.github.io/lab1-react-vite-gh-pages' 
})