<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuth } from '../composables/useAuth';

const router = useRouter();
const { currentUser, logout } = useAuth();

const handleLogout = () => {
  logout();
  router.push('/');
};
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-10 space-y-6">
    <div class="shiny-card rounded-3xl p-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div
            class="w-16 h-16 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-emerald-950 font-extrabold text-2xl flex items-center justify-center shadow-lg"
          >
            {{ currentUser?.name?.charAt(0).toUpperCase() || 'U' }}
          </div>
          <div>
            <h1 class="text-2xl font-extrabold text-gold-gradient">
              {{ currentUser?.name }}
            </h1>
            <p class="text-sm text-emerald-100/75">{{ currentUser?.email }}</p>
          </div>
        </div>

        <span
          class="self-start sm:self-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400/15 border border-amber-400/50 text-amber-300"
        >
          {{ currentUser?.user_type || 'user' }}
        </span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div class="rounded-3xl bg-emerald-950/60 border border-amber-400/25 p-5">
          <p class="text-xs uppercase tracking-wider text-amber-300/80">Member ID</p>
          <p class="text-xl font-bold text-emerald-50 mt-1">#{{ currentUser?.id }}</p>
        </div>

        <div class="rounded-3xl bg-emerald-950/60 border border-amber-400/25 p-5">
          <p class="text-xs uppercase tracking-wider text-amber-300/80">Card Status</p>
          <p class="text-xl font-bold text-gold-gradient mt-1">Emerald Gold Active</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-3 pt-2">
        <button
          @click="router.push('/chats')"
          class="btn-gold px-6 py-2.5 text-sm cursor-pointer"
        >
          Go to My Chats
        </button>
        <button
          @click="handleLogout"
          class="btn-emerald px-6 py-2.5 text-sm font-semibold cursor-pointer"
        >
          Log Out
        </button>
      </div>
    </div>
  </div>
</template>
