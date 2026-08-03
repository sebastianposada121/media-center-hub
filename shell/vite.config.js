import { defineConfig } from 'vite';
import { federation } from '@module-federation/vite';

const remotesDef = {
  mfe_player: { deployPath: 'mfe-player' },
  mfe_chat: { deployPath: 'mfe-chat' },
  mfe_guide: { deployPath: 'mfe-guide' },
  mfe_metrics: { deployPath: 'mfe-metrics' },
};

const remotes = Object.fromEntries(
  Object.entries(remotesDef).map(([name, { deployPath }]) => [
    name,
    { type: 'module', name, entry: `/${deployPath}/remoteEntry.js` },
  ])
);

export default defineConfig({
  base: process.env.MF_BASE || '/',
  plugins: [
    federation({
      name: 'mediacenter_shell',
      dts: false,
      remotes,
    }),
  ],
  server: {
    port: 3000,
    origin: 'http://localhost:3000',
    cors: true,
  },
  build: {
    target: 'esnext',
  },
});
