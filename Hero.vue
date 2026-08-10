<script setup lang="ts">
import { Sparkles, ArrowRight, Github, Heart, Zap, Sparkle } from "lucide-vue-next";
import AuroraBackground from "~/components/ui/AuroraBackground.vue";
import Particles from "~/components/ui/Particles.vue";
import MagneticButton from "~/components/ui/MagneticButton.vue";
</script>

<template>
  <section id="top" class="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20">
    <AuroraBackground dense />
    <Particles :count="30" />

    <div class="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
      <div data-reveal>
        <div class="eyebrow">
          <Sparkles class="h-3.5 w-3.5 text-violet-glow" />
          Beautiful Vue &amp; Nuxt Components
        </div>

        <h1 class="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Build beautiful websites with
          <span class="gradient-text block">Vue &amp; Nuxt.</span>
        </h1>

        <p class="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
          A community-driven collection of elegant, reusable and animated components for Vue and
          Nuxt. Inspired by Aceternity UI and Magic UI, built for the Vue ecosystem.
        </p>

        <div class="mt-9 flex flex-wrap items-center gap-4">
          <MagneticButton href="#showcase" variant="primary">
            Explore Components
            <ArrowRight class="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton
            href="https://github.com/unovue/inspira-ui"
            variant="secondary"
          >
            <Github class="h-4 w-4" />
            View on GitHub
          </MagneticButton>
        </div>

        <div class="mt-10 flex items-center gap-6 text-sm text-white/40">
          <span class="flex items-center gap-1.5"><Zap class="h-3.5 w-3.5" /> MIT Licensed</span>
          <span class="flex items-center gap-1.5"><Heart class="h-3.5 w-3.5" /> Open Source</span>
          <span class="flex items-center gap-1.5"><Sparkle class="h-3.5 w-3.5" /> Community Driven</span>
        </div>
      </div>

      <div data-reveal data-reveal-delay="150" class="relative">
        <HeroVisual />
      </div>
    </div>
  </section>
</template>
