<script setup lang="ts">
import { Lightbulb, Bug, GitPullRequest, FileText, Wrench } from "lucide-vue-next";
import MagneticButton from "~/components/ui/MagneticButton.vue";

const ways = [
  { icon: Lightbulb, label: "Suggest components" },
  { icon: Bug, label: "Report bugs" },
  { icon: GitPullRequest, label: "Submit pull requests" },
  { icon: FileText, label: "Improve documentation" },
  { icon: Wrench, label: "Create new components" },
];

// deterministic pseudo-contribution grid (weeks x days)
const weeks = 26;
const days = 7;
function intensity(w: number, d: number) {
  const v = Math.abs(Math.sin(w * 12.9898 + d * 78.233) * 43758.5453) % 1;
  if (v > 0.88) return 3;
  if (v > 0.7) return 2;
  if (v > 0.45) return 1;
  return 0;
}
const cells = Array.from({ length: weeks }, (_, w) =>
  Array.from({ length: days }, (_, d) => intensity(w, d))
);
const shades = ["bg-white/[0.05]", "bg-violet-glow/30", "bg-violet-glow/60", "bg-violet-glow"];
</script>

<template>
  <section id="community" class="relative py-28">
    <div class="mx-auto max-w-7xl px-6">
      <div class="grid gap-14 lg:grid-cols-2 lg:items-center">
        <div data-reveal>
          <p class="eyebrow">Community</p>
          <h2 class="section-heading mt-5">
            Built by the <span class="gradient-text">community.</span>
          </h2>
          <p class="mt-4 max-w-lg text-white/50">
            Inspira UI grows through the people who use it. Here's how developers shape what
            comes next.
          </p>

          <ul class="mt-8 space-y-3">
            <li
              v-for="way in ways"
              :key="way.label"
              class="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 transition-colors duration-200 hover:bg-white/[0.05]"
            >
              <component :is="way.icon" class="h-4 w-4 text-violet-glow" />
              <span class="text-sm text-white/75">{{ way.label }}</span>
            </li>
          </ul>

          <MagneticButton
            href="https://github.com/unovue/inspira-ui"
            variant="primary"
            class="mt-8"
          >
            Contribute on GitHub
          </MagneticButton>
        </div>

        <div data-reveal data-reveal-delay="150" class="glass-card glow-border p-6">
          <p class="font-mono text-xs text-white/35">contributions.json</p>
          <div class="mt-4 flex gap-[3px] overflow-x-auto">
            <div v-for="(week, w) in cells" :key="w" class="flex flex-col gap-[3px]">
              <span
                v-for="(cell, d) in week"
                :key="d"
                class="h-2.5 w-2.5 rounded-[2px] transition-colors duration-300"
                :class="shades[cell]"
                :style="{ animationDelay: `${(w * 7 + d) * 4}ms` }"
              />
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between text-xs text-white/35">
            <span>Less</span>
            <div class="flex gap-1">
              <span v-for="(s, i) in shades" :key="i" class="h-2.5 w-2.5 rounded-[2px]" :class="s" />
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
