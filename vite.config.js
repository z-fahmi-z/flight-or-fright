import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],  
  build: {
    chunkSizeWarningLimit: 2000 // 2000 kB (your globe is 1838 kB)
  }
})