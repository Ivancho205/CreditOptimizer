<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '../composables/useAuth';

const router = useRouter();
const { register, authLoading, authError } = useAuth();

const name = ref('');
const email = ref('');
const password = ref('');

const handleRegister = async () => {
  const ok = await register(name.value, email.value, password.value);
  if (ok) {
    router.push('/chats');
  }
};
</script>

<template>
  <div class="max-w-md mx-auto px-4 py-12">
    <div class="shiny-card rounded-3xl p-8 space-y-6">
      <div class="text-center space-y-2">
        <h1 class="text-3xl font-extrabold text-gold-gradient">Create Account</h1>
        <p class="text-sm text-emerald-100/75">
          Join CreditOptimizer and start saving your financial chats.
        </p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <div class="space-y-1.5">
          <label class="block text-xs font-semibold uppercase tracking-wider text-amber-300">
            Full Name
          </label>
          <input
            v-model="name"
            type="text"
            required
            placeholder="Ada Lovelace"
            class="w-full px-4 py-3 rounded-full bg-emerald-950/80 border border-amber-400/35 text-emerald-50 placeholder-emerald-400/40 focus:outline-none focus:border-amber-300"
          />
        </div>

        <div class="space-y-1.5">
          <label class="block text-xs font-semibold uppercase tracking-wider text-amber-300">
            Email
          </label>
          <input
            v-model="email"
            type="email"
            required
            placeholder="ada@example.com"
            class="w-full px-4 py-3 rounded-full bg-emerald-950/80 border border-amber-400/35 text-emerald-50 placeholder-emerald-400/40 focus:outline-none focus:border-amber-300"
          />
        </div>

        <div class="space-y-1.5">
          <label class="block text-xs font-semibold uppercase tracking-wider text-amber-300">
            Password
          </label>
          <input
            v-model="password"
            type="password"
            required
            minlength="4"
            placeholder="••••••••"
            class="w-full px-4 py-3 rounded-full bg-emerald-950/80 border border-amber-400/35 text-emerald-50 placeholder-emerald-400/40 focus:outline-none focus:border-amber-300"
          />
        </div>

        <p
          v-if="authError"
          class="text-xs text-red-300 bg-red-950/50 border border-red-400/40 rounded-2xl px-4 py-2.5"
        >
          {{ authError }}
        </p>

        <button
          type="submit"
          :disabled="authLoading"
          class="btn-gold w-full py-3 text-sm cursor-pointer disabled:opacity-60"
        >
          {{ authLoading ? 'Creating account...' : 'Register' }}
        </button>
      </form>

      <p class="text-center text-xs text-emerald-200/70 pt-2">
        Already have an account?
        <RouterLink to="/login" class="text-amber-300 font-semibold hover:underline">
          Log in
        </RouterLink>
      </p>
    </div>
  </div>
</template>
