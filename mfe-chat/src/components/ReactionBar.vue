<script setup>
import { MfeBus } from '../event-bus.js';

const reactions = ['🔥', '👏', '❤️', '🚀', '😮'];

function sendReaction(emoji) {
  MfeBus.emit('MFE_REACTION_TRIGGERED', { emoji });
}
</script>

<template>
  <div class="py-2 flex items-center justify-around border-t border-slate-800 my-2">
    <button
      v-for="emoji in reactions"
      :key="emoji"
      @click="sendReaction(emoji)"
      class="text-lg hover:scale-125 transition-transform active:scale-95"
    >
      {{ emoji }}
    </button>
  </div>
</template>
