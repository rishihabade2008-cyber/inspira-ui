<script setup lang="ts">
import { ref, onMounted } from "vue";
import { Scale, Github, Users2, Component } from "lucide-vue-next";
import MagneticButton from "~/components/ui/MagneticButton.vue";

const stats = [
  { icon: Scale, value: 100, suffix: "%", label: "MIT Licensed" },
  { icon: Github, value: 4900, suffix: "+", label: "GitHub Stars" },
  { icon: Users2, value: 90, suffix: "+", label: "Contributors" },
  { icon: Component, value: 45, suffix: "+", label: "Components" },
];

const displayed = ref(stats.map(() => 0));

onMounted(() => {
  const el = document.getElementById("oss-stats-anchor");
  if (!el) return;
  const obs = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;
      stats.forEach((s, i) => {
        const duration = 1400;
        const start = performance.now();
        function tick(now: number) {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          displayed.value[i] = Math.round(s.value * eased);
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
      obs.disconnect();
    },
    { threshold: 0.4 }
  );
  obs.observe(el);
});
</script>

<template>
  <section class="relative border-y border-white/5 py-24">
    <div id="oss-stats-anchor" class="mx-auto max-w-6xl px-6">
      <div class="grid grid-cols-2 gap-6 lg:grid-cols-4" data-reveal>
        <div
          v-for="(s, i) in stats"
          :key="s.label"
          class="glass-card glow-border flex flex-col items-center gap-2 px-4 py-8 text-center"
        >
          <component :is="s.icon" class="h-5 w-5 text-violet-glow" />
          <p class="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {{ displayed[i] }}{{ s.suffix }}
          </p>
          <p class="text-xs text-white/45">{{ s.label }}</p>
        </div>
      </div>

      <div class="mt-14 flex flex-col items-center gap-4 text-center" data-reveal data-reveal-delay="150">
        <p class="max-w-lg text-white/50">
          Vue + Nuxt native. Open source. Community driven. Everything Inspira UI ships is
          free to use, fork, and build on.
        </p>
        <MagneticButton href="https://github.com/unovue/inspira-ui" variant="secondary">
          <Github class="h-4 w-4" /> Star on GitHub
        </MagneticButton>
      </div>
    </div>
  </section>
</template>
