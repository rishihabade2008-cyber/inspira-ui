<script setup lang="ts">
import { ArrowRight } from "lucide-vue-next";
import AuroraBackground from "~/components/ui/AuroraBackground.vue";
import Particles from "~/components/ui/Particles.vue";
import MagneticButton from "~/components/ui/MagneticButton.vue";
</script>

<template>
  <section class="relative overflow-hidden py-32">
    <AuroraBackground dense />
    <Particles :count="20" />
    <div class="relative mx-auto max-w-3xl px-6 text-center" data-reveal>
      <h2 class="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
        Ready to build <span class="gradient-text">something beautiful?</span>
      </h2>
      <p class="mx-auto mt-5 max-w-lg text-lg text-white/55">
        Explore the components and start building your next Vue or Nuxt project.
      </p>
      <div class="mt-9 flex flex-wrap items-center justify-center gap-4">
        <MagneticButton href="#showcase" variant="primary">
          Explore Components <ArrowRight class="h-4 w-4" />
        </MagneticButton>
        <MagneticButton href="#docs" variant="secondary">Get Started</MagneticButton>
      </div>
    </div>
  </section>
</template>
