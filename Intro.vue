<script setup lang="ts">
import { Layers, Rocket, Heart } from "lucide-vue-next";

const pillars = [
  { icon: Layers, label: "Vue 3", desc: "Composition API native" },
  { icon: Rocket, label: "Nuxt", desc: "SSR & static ready" },
  { icon: Heart, label: "Open Source", desc: "MIT licensed, forever" },
];
</script>

<template>
  <section class="relative border-y border-white/5 py-24">
    <div class="mx-auto max-w-4xl px-6 text-center" data-reveal>
      <h2 class="section-heading">
        The Vue ecosystem <span class="gradient-text">deserves beautiful UI too.</span>
      </h2>
      <p class="mx-auto mt-5 max-w-2xl text-lg text-white/55">
        Inspira UI brings the beauty and functionality of modern animated component
        collections to Vue and Nuxt.
      </p>

      <div class="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div
          v-for="(p, i) in pillars"
          :key="p.label"
          data-reveal
          :data-reveal-delay="i * 100"
          class="glass-card glow-border flex flex-col items-center gap-3 px-6 py-8 transition-transform duration-300 hover:-translate-y-1"
        >
          <div
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(139,92,246,0.25),rgba(59,130,246,0.25))] animate-pulse-glow"
          >
            <component :is="p.icon" class="h-5 w-5 text-white" />
          </div>
          <p class="text-lg font-semibold">{{ p.label }}</p>
          <p class="text-sm text-white/45">{{ p.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
