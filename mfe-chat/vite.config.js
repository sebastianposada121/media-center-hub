import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { federation } from '@module-federation/vite';

export default defineConfig({
  base: process.env.MF_BASE || '/',
  plugins: [
    vue(),
    federation({
      name: 'mfe_chat',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: {
        './App': './src/main.js',
      },
      shared: {
        vue: { singleton: true },
      },
    }),
  ],
  server: {
    port: 3002,
    origin: 'http://localhost:3002',
    cors: true,
  },
  build: {
    target: 'esnext',
  },
});
