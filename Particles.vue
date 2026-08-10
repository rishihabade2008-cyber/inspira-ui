<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(defineProps<{ count?: number }>(), { count: 24 });

interface Dot {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

const dots = computed<Dot[]>(() =>
  Array.from({ length: props.count }, (_, id) => ({
    id,
    left: Math.round(Math.random() * 1000) / 10,
    top: Math.round(Math.random() * 1000) / 10,
    size: 1 + Math.random() * 2.5,
    duration: 5 + Math.random() * 8,
    delay: Math.random() * 6,
    opacity: 0.25 + Math.random() * 0.5,
  }))
);
</script>

<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <span
      v-for="dot in dots"
      :key="dot.id"
      class="absolute rounded-full bg-white animate-float"
      :style="{
        left: dot.left + '%',
        top: dot.top + '%',
        width: dot.size + 'px',
        height: dot.size + 'px',
        opacity: dot.opacity,
        animationDuration: dot.duration + 's',
        animationDelay: dot.delay + 's',
        boxShadow: '0 0 6px 1px rgba(139,92,246,0.6)',
      }"
    />
  </div>
</template>
