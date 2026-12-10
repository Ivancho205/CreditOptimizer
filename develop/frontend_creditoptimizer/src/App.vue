<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuth } from './composables/useAuth';

const router = useRouter();
const { isAuthenticated, currentUser, logout } = useAuth();

const handleLogout = () => {
  logout();
  router.push('/');
};
</script>

<template>
  <div id="app" class="min-h-screen flex flex-col">
    <header class="px-4 pt-4">
      <nav
        class="max-w-5xl mx-auto shiny-card rounded-full px-6 py-3 flex items-center justify-between gap-4"
      >
        <RouterLink to="/" class="flex items-center gap-2.5">
          <span
            class="w-8 h-8 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 flex items-center justify-center text-emerald-950 font-black text-sm shadow"
          >
            CO
          </span>
          <span class="font-extrabold tracking-tight text-gold-gradient text-lg">
            CreditOptimizer
          </span>
        </RouterLink>

        <div class="flex items-center gap-2 sm:gap-3">
          <template v-if="!isAuthenticated">
            <RouterLink
              to="/"
              class="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-emerald-100 hover:text-amber-300 transition"
            >
              Home
            </RouterLink>
            <RouterLink
              to="/login"
              class="btn-emerald px-4 py-1.5 text-xs sm:text-sm font-semibold"
            >
              Log In
            </RouterLink>
            <RouterLink
              to="/register"
              class="btn-gold px-4 py-1.5 text-xs sm:text-sm"
            >
              Register
            </RouterLink>
          </template>

          <template v-else>
            <RouterLink
              to="/chats"
              class="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-emerald-100 hover:text-amber-300 transition"
            >
              Chats
            </RouterLink>
            <RouterLink
              to="/profile"
              class="btn-emerald px-4 py-1.5 text-xs sm:text-sm font-semibold"
            >
              {{ currentUser?.name || 'Profile' }}
            </RouterLink>
            <button
              @click="handleLogout"
              class="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-amber-300/90 hover:text-amber-200 cursor-pointer"
            >
              Log Out
            </button>
          </template>
        </div>
      </nav>
    </header>

    <main class="flex-1">
      <RouterView />
    </main>
  </div>
</template>
