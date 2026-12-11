import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

// Plugin to auto-generate 404.html for GitHub Pages SPA routing
function githubPagesPlugin() {
  return {
    name: 'github-pages-spa',
    closeBundle() {
      const indexPath = path.resolve(__dirname, 'dist/index.html');
      const notFoundPath = path.resolve(__dirname, 'dist/404.html');
      if (fs.existsSync(indexPath)) {
        fs.copyFileSync(indexPath, notFoundPath);
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), githubPagesPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
});
