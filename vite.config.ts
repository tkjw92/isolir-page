import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'; // If using TypeScript, install types: npm i -D @types/node
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // This maps '@' directly to your 'src' directory
      '@': path.resolve(__dirname, './src'),
      // You can add more specific aliases if desired
      '@components': path.resolve(__dirname, './src/components'),
    },
  },
});