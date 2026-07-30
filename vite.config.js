import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Base is '/' because we're serving from a custom domain (shivamsharma.tech)
  // NOT from a GitHub subdirectory like /repo-name/
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  server: {
    host: '127.0.0.1',
    port: 3000,
    open: true
  }
});
