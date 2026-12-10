<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '../composables/useAuth';
import { useChatStore } from '../composables/useChatStore';

const router = useRouter();
const { currentUser } = useAuth();
const userId = currentUser.value?.id ?? 0;
const { chats, createChat, deleteChat } = useChatStore(userId);

const newTitle = ref('');
const newType = ref('Credit Advice');

const handleCreate = () => {
  if (!newTitle.value.trim()) return;
  const created = createChat(newTitle.value, newType.value);
  newTitle.value = '';
  router.push(`/chats/${created.id}`);
};
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-10 space-y-8">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-extrabold text-gold-gradient">Chats Storage</h1>
        <p class="text-sm text-emerald-100/75 mt-1">
          Create, open, or delete your saved CreditOptimizer conversations.
        </p>
      </div>
    </div>

    <!-- Create New Chat Card -->
    <form @submit.prevent="handleCreate" class="shiny-card rounded-3xl p-6 space-y-4">
      <h2 class="text-base font-bold text-amber-300">Start a New Chat</h2>
      <div class="flex flex-col sm:flex-row gap-3">
        <input
          v-model="newTitle"
          type="text"
          required
          placeholder="e.g., Best Cashback Card Strategy"
          class="flex-1 px-4 py-3 rounded-full bg-emerald-950/80 border border-amber-400/35 text-emerald-50 placeholder-emerald-400/40 focus:outline-none focus:border-amber-300"
        />
        <select
          v-model="newType"
          class="px-4 py-3 rounded-full bg-emerald-950/80 border border-amber-400/35 text-emerald-50 focus:outline-none focus:border-amber-300"
        >
          <option value="Credit Advice">Credit Advice</option>
          <option value="Debt Payoff">Debt Payoff</option>
          <option value="Rewards">Rewards</option>
        </select>
        <button type="submit" class="btn-gold px-6 py-3 text-sm cursor-pointer">
          + Create Chat
        </button>
      </div>
    </form>

    <!-- Stored Chats List -->
    <div v-if="chats.length === 0" class="shiny-card rounded-3xl p-10 text-center space-y-2">
      <p class="text-lg font-semibold text-amber-300">No chats stored yet</p>
      <p class="text-sm text-emerald-100/70">
        Create your first chat above to start optimizing your credit.
      </p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div
        v-for="chat in chats"
        :key="chat.id"
        class="shiny-card rounded-3xl p-6 flex flex-col justify-between gap-4"
      >
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span
              class="px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/15 border border-amber-400/40 text-amber-300"
            >
              {{ chat.type_chat }}
            </span>
            <span class="text-xs text-emerald-200/60">
              {{ chat.messages.length }} msg{{ chat.messages.length === 1 ? '' : 's' }}
            </span>
          </div>
          <h3 class="text-lg font-bold text-emerald-50">{{ chat.title }}</h3>
          <p class="text-xs text-emerald-200/70 line-clamp-2">
            {{ chat.messages[chat.messages.length - 1]?.text || 'No messages yet' }}
          </p>
        </div>

        <div class="flex items-center justify-between gap-3 pt-2">
          <button
            @click="router.push(`/chats/${chat.id}`)"
            class="btn-gold px-5 py-2 text-xs cursor-pointer"
          >
            Open Chat
          </button>
          <button
            @click="deleteChat(chat.id)"
            class="px-4 py-2 rounded-full text-xs font-semibold border border-red-400/40 text-red-300 hover:bg-red-950/60 transition cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
