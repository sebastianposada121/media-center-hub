<script setup>
import { ref } from 'vue';
import { MfeBus } from '../event-bus.js';

const emit = defineEmits(['send']);
const inputText = ref('');

function handleSubmit() {
  const text = inputText.value.trim();
  if (!text) return;
  emit('send', text);
  MfeBus.emit('MFE_CHAT_MESSAGE_SENT', { user: 'User', message: text });
  inputText.value = '';
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="flex gap-2">
    <input
      v-model="inputText"
      type="text"
      placeholder="Escribe en el chat..."
      required
      class="flex-1 bg-slate-950 text-slate-100 border border-slate-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
    />
    <button
      type="submit"
      class="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-3 py-2 rounded-lg text-xs transition-colors flex items-center gap-1"
    >
      <i class="fa-solid fa-paper-plane" />
    </button>
  </form>
</template>
