<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuth } from '../composables/useAuth';
import { useChatStore } from '../composables/useChatStore';

const route = useRoute();
const router = useRouter();
const { currentUser } = useAuth();
const userId = currentUser.value?.id ?? 0;
const { getChatById, sendMessage, isReplying } = useChatStore(userId);

const chatId = computed(() => Number(route.params.id));
const chat = computed(() => getChatById(chatId.value));
const messageInput = ref('');

const handleSend = async () => {
  if (!messageInput.value.trim() || !chat.value || isReplying.value) return;
  const text = messageInput.value;
  messageInput.value = '';
  await sendMessage(chat.value.id, text);
};
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <div v-if="!chat" class="shiny-card rounded-3xl p-10 text-center space-y-4">
      <h1 class="text-2xl font-bold text-amber-300">Chat not found</h1>
      <button @click="router.push('/chats')" class="btn-gold px-6 py-2.5 text-sm cursor-pointer">
        Back to Chats
      </button>
    </div>

    <div v-else class="shiny-card rounded-3xl p-6 flex flex-col h-[72vh]">
      <!-- Header -->
      <div class="flex items-center justify-between pb-4 border-b border-amber-400/25">
        <div>
          <h1 class="text-xl font-extrabold text-gold-gradient">{{ chat.title }}</h1>
          <span class="text-xs text-amber-300/80">{{ chat.type_chat }}</span>
        </div>
        <button
          @click="router.push('/chats')"
          class="btn-emerald px-4 py-2 text-xs font-semibold cursor-pointer"
        >
          ← All Chats
        </button>
      </div>

      <!-- Messages -->
      <div class="flex-1 overflow-y-auto py-5 space-y-4 pr-1">
        <div
          v-for="msg in chat.messages"
          :key="msg.id"
          class="flex"
          :class="msg.sender === 'user' ? 'justify-end' : 'justify-start'"
        >
          <div
            class="max-w-[80%] rounded-3xl px-5 py-3.5 text-sm leading-relaxed"
            :class="
              msg.sender === 'user'
                ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-emerald-950 font-medium shadow-md'
                : 'bg-emerald-950/80 border border-amber-400/30 text-emerald-50'
            "
          >
            <p>{{ msg.text }}</p>
            <span
              class="block text-[10px] mt-1.5 opacity-70 text-right"
            >
              {{ msg.timestamp }}
            </span>
          </div>
        </div>
        <div v-if="isReplying" class="flex justify-start">
          <div
            class="rounded-3xl px-5 py-3 text-sm bg-emerald-950/80 border border-amber-400/30 text-amber-300 animate-pulse"
          >
            Thinking...
          </div>
        </div>
      </div>

      <!-- Input -->
      <form @submit.prevent="handleSend" class="pt-4 border-t border-amber-400/25 flex gap-3">
        <input
          v-model="messageInput"
          type="text"
          :disabled="isReplying"
          placeholder="Ask about credit optimization..."
          class="flex-1 px-5 py-3 rounded-full bg-emerald-950/80 border border-amber-400/35 text-emerald-50 placeholder-emerald-400/40 focus:outline-none focus:border-amber-300 disabled:opacity-60"
        />
        <button
          type="submit"
          :disabled="isReplying"
          class="btn-gold px-7 py-3 text-sm cursor-pointer disabled:opacity-60"
        >
          {{ isReplying ? '...' : 'Send' }}
        </button>
      </form>
    </div>
  </div>
</template>
