<script setup>
import { ref } from 'vue';
import ChatFeed from './components/ChatFeed.vue';
import ChatInput from './components/ChatInput.vue';
import ReactionBar from './components/ReactionBar.vue';

const chatFeed = ref(null);

function handleSend(text) {
  if (chatFeed.value) {
    chatFeed.value.appendMessage('Tú', text, 'text-emerald-400');
  }
}
</script>

<template>
  <section class="p-0 flex flex-col h-full">
    <div class="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
      <div class="flex items-center gap-2">
        <span class="w-3 h-3 rounded-full bg-[#42b883]" />
        <h2 class="text-sm font-semibold text-emerald-300 uppercase tracking-wider">
          MFE 2: Live Chat & Reactions
        </h2>
      </div>
      <span class="text-xs bg-emerald-950/80 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full flex items-center gap-1">
        <i class="fa-brands fa-vuejs text-[#42b883]" /> Vue 3 Component
      </span>
    </div>

    <ChatFeed ref="chatFeed" />
    <ReactionBar />
    <ChatInput @send="handleSend" />
  </section>
</template>
