import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    port: 5174,     // 👈 Set your custom port here
    strictPort: true // (optional) Stops Vite if port is busy
  }
})