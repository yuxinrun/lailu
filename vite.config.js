import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/the-life-i-walked-through/
export default defineConfig({
  base: '/the-life-i-walked-through/',
  server: {
    port: 5174,
    open: false
  },
  preview: {
    port: 4174
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
