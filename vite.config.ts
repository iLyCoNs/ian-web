import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ command }) => ({
  plugins: [react()],
  root: path.resolve(__dirname, 'app'),
  publicDir: path.resolve(__dirname, 'app/public'),
  base: command === 'build' ? '/ian-web/' : '/',
  build: {
    outDir: path.resolve(__dirname),
    emptyOutDir: false,
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      input: path.resolve(__dirname, 'app/index.html'),
      output: {
        manualChunks: {
          three: ['three'],
          gsap: ['gsap', 'lenis'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
}));
