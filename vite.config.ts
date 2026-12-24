import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: ['index.html', 'christmas/index.html'],
      output: {
        // React gets its own file, so that /christmas does not load three.js.
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\/|commonjsHelpers/.test(id)) return 'vendor-react';
          if (/node_modules\/(three|@react-three)\//.test(id)) return 'vendor-three';
          if (/node_modules\/(motion|motion-dom|motion-utils|framer-motion)\//.test(id)) return 'vendor-motion';
        },
      },
    },
  },
});
