import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 3000,
    strictPort: false,
    open: 'https://livingtmorrow-fawn.vercel.app/',
    host: 'localhost'
  },
  preview: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0
  }
});