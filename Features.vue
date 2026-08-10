<script setup lang="ts">
import { Github, SlidersHorizontal, Sparkles, Smartphone, Blocks, Users } from "lucide-vue-next";
import SpotlightCard from "~/components/ui/SpotlightCard.vue";

const features = [
  {
    n: "01",
    icon: Github,
    title: "Free & Open Source",
    desc: "Completely open source under the MIT license.",
  },
  {
    n: "02",
    icon: SlidersHorizontal,
    title: "Highly Configurable",
    desc: "Customize components to match your project's design.",
  },
  {
    n: "03",
    icon: Sparkles,
    title: "Beautiful Components",
    desc: "A large collection of modern animated components.",
  },
  {
    n: "04",
    icon: Smartphone,
    title: "Mobile Optimized",
    desc: "Components designed to work beautifully across screen sizes.",
  },
  {
    n: "05",
    icon: Blocks,
    title: "Nuxt Ready",
    desc: "Built specifically for the Vue and Nuxt ecosystem.",
  },
  {
    n: "06",
    icon: Users,
    title: "Community Driven",
    desc: "Built with contributions from the community.",
  },
];
</script>

<template>
  <section class="relative py-28">
    <div class="mx-auto max-w-7xl px-6">
      <div class="max-w-2xl" data-reveal>
        <p class="eyebrow">Why Inspira UI</p>
        <h2 class="section-heading mt-5">
          Everything you need to <span class="gradient-text">build something beautiful.</span>
        </h2>
      </div>

      <div class="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <SpotlightCard
          v-for="(f, i) in features"
          :key="f.title"
          data-reveal
          :data-reveal-delay="(i % 3) * 100"
        >
          <div class="flex items-start justify-between">
            <div
              class="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04] border border-white/8 transition-transform duration-300 group-hover:scale-110"
            >
              <component :is="f.icon" class="h-5 w-5 text-violet-glow" />
            </div>
            <span class="font-mono text-xs text-white/25">{{ f.n }}</span>
          </div>
          <h3 class="mt-5 text-lg font-semibold">{{ f.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-white/50">{{ f.desc }}</p>
        </SpotlightCard>
      </div>
    </div>
  </section>
</template>
