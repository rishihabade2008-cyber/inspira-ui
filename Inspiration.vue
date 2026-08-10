<script setup lang="ts">
const chain = [
  { label: "Aceternity UI", desc: "Animated React components", accent: "#8b5cf6" },
  { label: "Magic UI", desc: "Design-forward React library", accent: "#3b82f6" },
  { label: "Inspira UI", desc: "The Vue & Nuxt translation", accent: "#ec4899" },
  { label: "Your Project", desc: "Built with Vue + Nuxt", accent: "#8b5cf6" },
];
</script>

<template>
  <section id="why" class="relative border-y border-white/5 py-28">
    <div class="mx-auto max-w-3xl px-6 text-center" data-reveal>
      <p class="eyebrow mx-auto w-fit">Lineage</p>
      <h2 class="section-heading mt-5">
        Inspired by the best. <span class="gradient-text">Built for Vue.</span>
      </h2>
      <p class="mt-4 text-white/50">
        Inspira UI takes inspiration from modern component ecosystems while adding custom
        components and community contributions, purpose-built for Vue and Nuxt.
      </p>
    </div>

    <div class="relative mx-auto mt-16 max-w-xl px-6">
      <div
        class="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-violet-glow/60 via-blue-glow/50 to-pink-glow/60"
        aria-hidden="true"
      />
      <div
        v-for="(item, i) in chain"
        :key="item.label"
        data-reveal
        :data-reveal-delay="i * 120"
        class="relative mb-10 flex items-center justify-center last:mb-0"
      >
        <div class="glass-card glow-border relative z-10 w-64 px-5 py-4 text-center">
          <span
            class="mx-auto mb-2 block h-2 w-2 rounded-full"
            :style="{ background: item.accent, boxShadow: `0 0 10px 2px ${item.accent}` }"
          />
          <p class="font-semibold" :class="item.label === 'Inspira UI' ? 'gradient-text' : ''">
            {{ item.label }}
          </p>
          <p class="mt-1 text-xs text-white/45">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
