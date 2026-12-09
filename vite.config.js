import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  server:{
    port:'5173'
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
    port:'5173'
  },
  plugins: [react(),tailwindcss()],
})
