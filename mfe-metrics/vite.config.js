import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { federation } from '@module-federation/vite';

export default defineConfig({
  base: process.env.MF_BASE || '/',
  plugins: [
    svelte({
      compilerOptions: { hmr: false },
    }),
    federation({
      name: 'mfe_metrics',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: {
        './App': './src/main.js',
      },
    }),
  ],
  server: {
    port: 3004,
    origin: 'http://localhost:3004',
    cors: true,
  },
  build: {
    target: 'esnext',
  },
});
