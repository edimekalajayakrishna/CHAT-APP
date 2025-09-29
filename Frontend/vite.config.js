import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,   // This ensures the origin of the host header is changed to the target URL
        secure: false,        // This can be set to false for development if you're using HTTP and not HTTPS
      },
    },
  },
});

