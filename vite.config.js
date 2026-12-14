import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://yuxinrun.github.io/lailu/
export default defineConfig({
  base: '/lailu/',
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
