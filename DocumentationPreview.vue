<script setup lang="ts">
import { ref } from "vue";
import { BookOpen, Rocket, Blocks, Settings, Download, GitPullRequest, Terminal } from "lucide-vue-next";

const sidebar = [
  { label: "Introduction", icon: BookOpen },
  { label: "Getting Started", icon: Rocket },
  { label: "Components", icon: Blocks },
  { label: "Configuration", icon: Settings },
  { label: "Installation", icon: Download },
  { label: "Contribution", icon: GitPullRequest },
];
const active = ref("Installation");
</script>

<template>
  <section id="docs" class="relative py-28">
    <div class="mx-auto max-w-7xl px-6">
      <div class="max-w-2xl" data-reveal>
        <p class="eyebrow">Documentation</p>
        <h2 class="section-heading mt-5">
          Everything you need to <span class="gradient-text">get started.</span>
        </h2>
      </div>

      <div
        class="mt-14 grid grid-cols-1 overflow-hidden rounded-3xl border border-white/8 bg-white/[0.015] md:grid-cols-[240px_1fr]"
        data-reveal
        data-reveal-delay="100"
      >
        <!-- sidebar -->
        <aside class="border-b border-white/8 p-4 md:border-b-0 md:border-r">
          <p class="px-2 pb-2 font-mono text-[11px] uppercase tracking-wider text-white/30">Docs</p>
          <button
            v-for="item in sidebar"
            :key="item.label"
            class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-200"
            :class="active === item.label ? 'bg-white/[0.06] text-white' : 'text-white/50 hover:text-white/80'"
            @click="active = item.label"
          >
            <component :is="item.icon" class="h-4 w-4 shrink-0" />
            {{ item.label }}
          </button>
        </aside>

        <!-- content -->
        <div class="p-8">
          <p class="font-mono text-xs text-violet-glow">{{ active }}</p>
          <h3 class="mt-2 text-2xl font-bold">Install Inspira UI in your project</h3>
          <p class="mt-3 max-w-lg text-sm leading-relaxed text-white/50">
            Inspira UI isn't a package you install as a dependency — components are copied
            directly into your project, so you own the code and can customize every detail.
          </p>

          <div class="mt-6 overflow-hidden rounded-xl border border-white/8 bg-black/40">
            <div class="flex items-center gap-2 border-b border-white/8 px-4 py-2.5">
              <Terminal class="h-3.5 w-3.5 text-white/40" />
              <span class="font-mono text-[11px] text-white/40">terminal</span>
            </div>
            <div class="p-4 font-mono text-sm">
              <p class="text-white/30">$ npx nuxi@latest module add inspira-ui</p>
              <p class="mt-2 text-emerald-300/80">✔ Inspira UI added to nuxt.config.ts</p>
            </div>
          </div>

          <div class="mt-6 grid gap-3 sm:grid-cols-2">
            <div class="rounded-xl border border-white/8 bg-white/[0.02] p-4">
              <p class="font-mono text-xs text-white/40">components/AnimatedCard.vue</p>
              <p class="mt-2 text-sm text-white/60">Copied into your project — fully yours to edit.</p>
            </div>
            <div class="rounded-xl border border-white/8 bg-white/[0.02] p-4">
              <p class="font-mono text-xs text-white/40">tailwind.config.ts</p>
              <p class="mt-2 text-sm text-white/60">Extended automatically with Inspira tokens.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
