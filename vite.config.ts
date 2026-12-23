import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Supabase keys use public prefixes for both the Vite prototype and Next.js helpers.
export default defineConfig({
  plugins: [react()],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three-core';
          if (id.includes('/node_modules/@react-three/') || id.includes('/node_modules/three-stdlib/')) return 'three-workshop';
        },
      },
    },
  },
});
