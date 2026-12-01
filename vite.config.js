import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    // Keep SVGs (the Expertise tech icons) as separate files instead of
    // data URLs, which would put them in the JS bundle of every page.
    assetsInlineLimit: (file) => (file.endsWith('.svg') ? false : undefined),
  },
});
