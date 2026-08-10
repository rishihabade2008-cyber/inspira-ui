<script setup lang="ts">
import { Github, Globe, Sparkles } from "lucide-vue-next";
</script>

<template>
  <section class="relative py-24">
    <div class="mx-auto max-w-3xl px-6" data-reveal>
      <div class="glass-card glow-border flex flex-col items-center gap-5 p-10 text-center sm:flex-row sm:text-left">
        <div
          class="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#8b5cf6,#3b82f6)] text-xl font-bold"
        >
          RV
        </div>
        <div>
          <h3 class="text-xl font-bold">
            Created by <span class="gradient-text">Rahul Vashishtha</span>
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-white/50">
            Inspira UI was started to bring a similar modern component experience to the Vue
            ecosystem while growing through community contributions.
          </p>
          <div class="mt-4 flex flex-wrap justify-center gap-3 sm:justify-start">
            <a
              href="https://github.com/rahul-vashishtha"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/5"
            >
              <Github class="h-3.5 w-3.5" /> GitHub
            </a>
            <a
              href="https://rahulv.dev/"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/5"
            >
              <Globe class="h-3.5 w-3.5" /> Personal Website
            </a>
            <a
              href="https://inspira-ui.com/"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/5"
            >
              <Sparkles class="h-3.5 w-3.5" /> Inspira UI
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
