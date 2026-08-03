<script>
  import { onMount, onDestroy } from 'svelte';
  import StatCard from './components/StatCard.svelte';
  import {
    metrics,
    incrementChatRate,
    incrementViewers,
    updateStreamStatus,
    updateChannel,
  } from './stores/metrics.js';

  let cleanups = [];
  let viewerInterval;

  onMount(() => {
    const onPlayerState = (e) => updateStreamStatus(e.detail.playing);
    const onChannel = (e) => updateChannel(e.detail.channelName);
    const onChat = () => incrementChatRate();
    const onReaction = () => incrementViewers(Math.floor(Math.random() * 5) + 1);

    window.addEventListener('MFE_PLAYER_STATE', onPlayerState);
    window.addEventListener('MFE_CHANNEL_CHANGED', onChannel);
    window.addEventListener('MFE_CHAT_MESSAGE_SENT', onChat);
    window.addEventListener('MFE_REACTION_TRIGGERED', onReaction);

    cleanups.push(
      () => window.removeEventListener('MFE_PLAYER_STATE', onPlayerState),
      () => window.removeEventListener('MFE_CHANNEL_CHANGED', onChannel),
      () => window.removeEventListener('MFE_CHAT_MESSAGE_SENT', onChat),
      () => window.removeEventListener('MFE_REACTION_TRIGGERED', onReaction)
    );

    viewerInterval = setInterval(() => {
      incrementViewers(Math.floor(Math.random() * 11) - 5);
    }, 2000);
  });

  onDestroy(() => {
    cleanups.forEach((fn) => fn());
    clearInterval(viewerInterval);
  });

  let viewers = $derived($metrics.viewers.toLocaleString());
  let bitrate = $derived($metrics.bitrate);
  let fps = $derived($metrics.fps);
  let chatRate = $derived($metrics.chatRate);
</script>

<section class="p-0">
  <div class="flex items-center justify-between mb-3">
    <div class="flex items-center gap-2">
      <span class="w-3 h-3 rounded-full bg-[#ff3e00]"></span>
      <h2 class="text-sm font-semibold text-orange-400 uppercase tracking-wider">
        MFE 4: Real-time Stats
      </h2>
    </div>
    <span class="text-xs bg-orange-950/80 text-orange-300 border border-orange-800 px-2 py-0.5 rounded-full flex items-center gap-1">
      <i class="fa-solid fa-bolt text-[#ff3e00]"></i> Svelte Component
    </span>
  </div>

  <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
    <StatCard
      label="Espectadores"
      value={viewers}
      trend="+12%/min"
      trendColor="text-emerald-400"
    />
    <StatCard label="Bitrate Activo" value={bitrate} trend="Estable (CBR)" />
    <StatCard label="FPS Promedio" value={fps} trend="Sin Caídas" trendColor="text-emerald-400" />
    <StatCard
      label="Mensajes / Min"
      value={chatRate}
      trend="Interacción Alta"
      trendColor="text-orange-400"
    />
  </div>
</section>
