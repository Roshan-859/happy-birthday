import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this project from a repository subpath.
// Vercel serves it from the domain root.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/happy-birthday/' : '/',
  plugins: [react()],
  build: {
    target: 'esnext',
  },
});
