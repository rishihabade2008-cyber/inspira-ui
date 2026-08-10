<script setup lang="ts">
function onMove(e: MouseEvent) {
  const target = e.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--x", `${e.clientX - rect.left}px`);
  target.style.setProperty("--y", `${e.clientY - rect.top}px`);
}
</script>

<template>
  <div
    class="spotlight-card glass-card glow-border p-6 transition-transform duration-300 hover:-translate-y-1"
    @mousemove="onMove"
  >
    <slot />
  </div>
</template>
