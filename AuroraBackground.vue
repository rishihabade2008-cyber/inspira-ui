<script setup lang="ts">
defineProps<{ dense?: boolean }>();
</script>

<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <div class="absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_40%,transparent_100%)]" />
    <div
      class="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-violet-glow/30 blur-[120px] animate-float"
    />
    <div
      class="absolute top-10 right-1/4 h-[420px] w-[420px] rounded-full bg-blue-glow/25 blur-[110px] animate-float-delayed"
    />
    <div
      v-if="dense"
      class="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-pink-glow/20 blur-[100px] animate-pulse-glow"
    />
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void" />
  </div>
</template>
