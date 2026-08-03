<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { MfeBus } from '../event-bus.js';

const messages = ref([
  { user: 'Alex_Dev', text: '¡Esa jugada estuvo increíble! 🔥', color: 'text-emerald-400' },
  { user: 'Sarah_UX', text: '¿A qué hora empieza la siguiente partida?', color: 'text-cyan-400' },
  { user: 'Moderador', text: 'Recuerden mantener el respeto en el chat.', color: 'text-purple-400' },
]);

const chatFeed = ref(null);

function appendMessage(user, text, color = 'text-slate-300') {
  messages.value.push({ user, text, color });
  nextTick(() => {
    if (chatFeed.value) {
      chatFeed.value.scrollTop = chatFeed.value.scrollHeight;
    }
  });
}

let cleanupChannel = null;

onMounted(() => {
  cleanupChannel = MfeBus.on('MFE_CHANNEL_CHANGED', (e) => {
    appendMessage('Sistema', `Has cambiado a: ${e.detail.channelName}`, 'text-purple-400');
  });
});

onUnmounted(() => {
  if (cleanupChannel) cleanupChannel();
});
</script>

<template>
  <div ref="chatFeed" class="flex-1 overflow-y-auto space-y-3 pr-2 text-xs">
    <div
      v-for="(msg, i) in messages"
      :key="i"
      class="bg-slate-950/60 p-2 rounded-lg border border-slate-800"
    >
      <span class="font-bold" :class="msg.color">{{ msg.user }}:</span>
      <span class="text-slate-300 ml-1">{{ msg.text }}</span>
    </div>
  </div>
</template>
