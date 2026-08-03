import { writable } from 'svelte/store';

export const metrics = writable({
  viewers: 14280,
  bitrate: '6,850 Kbps',
  fps: '59.9 FPS',
  chatRate: 184,
  streamStatus: 'playing',
  activeChannel: 'CyberSports Final',
});

export function incrementChatRate() {
  metrics.update((m) => ({ ...m, chatRate: m.chatRate + 1 }));
}

export function incrementViewers(delta = 1) {
  metrics.update((m) => ({ ...m, viewers: m.viewers + delta }));
}

export function updateStreamStatus(playing) {
  metrics.update((m) => ({ ...m, streamStatus: playing ? 'playing' : 'paused' }));
}

export function updateChannel(channelName) {
  metrics.update((m) => ({ ...m, activeChannel: channelName }));
}
