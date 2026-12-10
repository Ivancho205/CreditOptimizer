<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuth } from '../composables/useAuth';

const router = useRouter();
const { isAuthenticated } = useAuth();
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 py-10 space-y-10">
    <!-- Hero Credit-Card-Style Banner -->
    <section class="shiny-card rounded-3xl p-8 md:p-12">
      <div class="flex flex-col md:flex-row items-center justify-between gap-8">
        <div class="space-y-5 max-w-xl">
          <span
            class="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-emerald-950/80 border border-amber-400/40 text-amber-300"
          >
            Smart Credit &amp; Financial Assistant
          </span>

          <h1 class="text-4xl md:text-5xl font-extrabold leading-tight text-gold-gradient">
            CreditOptimizer
          </h1>

          <p class="text-emerald-100/90 text-base md:text-lg leading-relaxed">
            Optimize your credit cards, reduce interest costs, and get personalized financial
            guidance. Store your conversations, track strategies, and make every swipe work
            smarter for you.
          </p>

          <div class="flex flex-wrap gap-4 pt-2">
            <template v-if="!isAuthenticated">
              <button
                @click="router.push('/register')"
                class="btn-gold px-7 py-3 text-sm md:text-base cursor-pointer"
              >
                Get Started
              </button>
              <button
                @click="router.push('/login')"
                class="btn-emerald px-7 py-3 text-sm md:text-base font-semibold cursor-pointer"
              >
                Log In
              </button>
            </template>
            <template v-else>
              <button
                @click="router.push('/chats')"
                class="btn-gold px-7 py-3 text-sm md:text-base cursor-pointer"
              >
                Open My Chats
              </button>
              <button
                @click="router.push('/profile')"
                class="btn-emerald px-7 py-3 text-sm md:text-base font-semibold cursor-pointer"
              >
                View Profile
              </button>
            </template>
          </div>
        </div>

        <!-- Decorative Shiny Credit Card -->
        <div
          class="shiny-card rounded-3xl p-6 w-full max-w-xs aspect-[1.586/1] flex flex-col justify-between border-amber-300/60"
        >
          <div class="flex items-center justify-between">
            <div class="w-11 h-8 rounded-xl bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 shadow-inner"></div>
            <span class="text-xs font-bold tracking-widest uppercase text-amber-300">
              GOLD TIER
            </span>
          </div>
          <div class="space-y-1">
            <p class="text-xs uppercase tracking-widest text-emerald-200/70">Credit Health</p>
            <p class="text-2xl font-bold text-gold-gradient">Optimized</p>
          </div>
          <div class="flex items-center justify-between text-xs text-emerald-100/80">
            <span>•••• •••• •••• 2026</span>
            <span class="text-amber-300 font-semibold">IUPB</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Feature Cards -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="shiny-card rounded-3xl p-6 space-y-3">
        <div
          class="w-11 h-11 rounded-full flex items-center justify-center bg-amber-400/15 border border-amber-400/40 text-amber-300 font-bold text-lg"
        >
          1
        </div>
        <h2 class="text-lg font-bold text-amber-300">Personal Credit Advisor</h2>
        <p class="text-sm text-emerald-100/80 leading-relaxed">
          Chat about APRs, credit utilization, cashback multipliers, and payoff strategies.
        </p>
      </div>

      <div class="shiny-card rounded-3xl p-6 space-y-3">
        <div
          class="w-11 h-11 rounded-full flex items-center justify-center bg-amber-400/15 border border-amber-400/40 text-amber-300 font-bold text-lg"
        >
          2
        </div>
        <h2 class="text-lg font-bold text-amber-300">Persistent Chat Storage</h2>
        <p class="text-sm text-emerald-100/80 leading-relaxed">
          Create, organize, revisit, and delete your financial conversations anytime.
        </p>
      </div>

      <div class="shiny-card rounded-3xl p-6 space-y-3">
        <div
          class="w-11 h-11 rounded-full flex items-center justify-center bg-amber-400/15 border border-amber-400/40 text-amber-300 font-bold text-lg"
        >
          3
        </div>
        <h2 class="text-lg font-bold text-amber-300">User Profiles</h2>
        <p class="text-sm text-emerald-100/80 leading-relaxed">
          Each user has their own isolated space with saved chats and account details.
        </p>
      </div>
    </section>
  </div>
</template>
