import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@components': path.resolve(import.meta.dirname, './src/components'),
      '@tokens': path.resolve(import.meta.dirname, './tokens'),
      '@layouts': path.resolve(import.meta.dirname, './src/layouts'),
    },
  },
})
