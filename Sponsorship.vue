<script setup lang="ts">
import { Heart } from "lucide-vue-next";
import MagneticButton from "~/components/ui/MagneticButton.vue";
</script>

<template>
  <section class="relative py-24">
    <div class="mx-auto max-w-2xl px-6 text-center" data-reveal>
      <div class="relative mx-auto flex h-14 w-14 items-center justify-center">
        <span class="absolute inset-0 rounded-full bg-pink-glow/30 blur-xl animate-pulse-glow" />
        <Heart class="relative h-7 w-7 text-pink-glow" fill="currentColor" />
      </div>
      <h2 class="section-heading mt-6">Help keep Inspira UI growing.</h2>
      <p class="mx-auto mt-4 max-w-md text-white/50">
        Support the development of Inspira UI and help build more beautiful components for
        the Vue ecosystem.
      </p>
      <MagneticButton
        href="https://github.com/sponsors/rahul-vashishtha"
        variant="primary"
        class="mt-8"
      >
        <Heart class="h-4 w-4" /> Sponsor Inspira UI
      </MagneticButton>
    </div>
  </section>
</template>
