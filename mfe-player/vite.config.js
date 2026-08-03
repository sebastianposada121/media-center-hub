import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  base: process.env.MF_BASE || '/',
  plugins: [
    react(),
    federation({
      name: 'mfe_player',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: {
        './App': './src/main.jsx',
      },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
      },
    }),
  ],
  server: {
    port: 3001,
    origin: 'http://localhost:3001',
    cors: true,
  },
  build: {
    target: 'esnext',
  },
});
