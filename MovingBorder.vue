<script setup lang="ts">
withDefaults(defineProps<{ rounded?: string }>(), { rounded: "rounded-2xl" });
</script>

<template>
  <div class="relative p-[1.5px]" :class="rounded">
    <div
      class="absolute inset-0 animate-border-flow bg-[length:200%_100%]"
      :class="rounded"
      style="background-image: linear-gradient(90deg, #8b5cf6, #3b82f6, #ec4899, #8b5cf6)"
    />
    <div class="relative h-full w-full bg-surface" :class="rounded">
      <slot />
    </div>
  </div>
</template>
