<script setup lang="ts">
import { ref } from "vue";

withDefaults(defineProps<{ variant?: "primary" | "secondary"; href?: string }>(), {
  variant: "primary",
});

const el = ref<HTMLElement | null>(null);
const style = ref({ transform: "translate(0px, 0px)" });

function onMove(e: MouseEvent) {
  if (!el.value) return;
  const rect = el.value.getBoundingClientRect();
  const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
  const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
  style.value = { transform: `translate(${x}px, ${y}px)` };
}

function onLeave() {
  style.value = { transform: "translate(0px, 0px)" };
}
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    ref="el"
    :href="href"
    class="transition-transform duration-200 ease-out will-change-transform"
    :class="variant === 'primary' ? 'btn-primary' : 'btn-secondary'"
    :style="style"
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <slot />
  </component>
</template>
