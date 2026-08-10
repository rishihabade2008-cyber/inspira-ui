<script setup lang="ts">
import { Sparkles, Github, Twitter } from "lucide-vue-next";

const columns = [
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#docs" },
      { label: "Components", href: "#showcase" },
      { label: "Getting Started", href: "#docs" },
      { label: "Configuration", href: "#docs" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "GitHub", href: "https://github.com/unovue/inspira-ui" },
      { label: "Contribute", href: "#community" },
      { label: "Issues", href: "https://github.com/unovue/inspira-ui/issues" },
      { label: "Discussions", href: "https://github.com/unovue/inspira-ui/discussions" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Author", href: "https://rahulv.dev/" },
      { label: "Sponsors", href: "https://github.com/sponsors/rahul-vashishtha" },
      { label: "License", href: "https://github.com/unovue/inspira-ui/blob/main/LICENSE.md" },
    ],
  },
];
</script>

<template>
  <footer class="relative border-t border-white/5 pt-16 pb-8">
    <div class="mx-auto max-w-7xl px-6">
      <div class="grid grid-cols-2 gap-10 md:grid-cols-5">
        <div class="col-span-2">
          <a href="#top" class="flex items-center gap-2">
            <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#8b5cf6,#3b82f6)]">
              <Sparkles class="h-4 w-4 text-white" />
            </span>
            <span class="text-lg font-bold">Inspira UI</span>
          </a>
          <p class="mt-4 max-w-xs text-sm text-white/45">
            Beautiful, reusable and animated components for Vue &amp; Nuxt.
          </p>
          <div class="mt-5 flex gap-3">
            <a
              href="https://github.com/unovue/inspira-ui"
              target="_blank"
              rel="noopener"
              class="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:text-white hover:border-white/25"
            >
              <Github class="h-4 w-4" />
            </a>
            <a
              href="https://rahulv.dev/"
              target="_blank"
              rel="noopener"
              class="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:text-white hover:border-white/25"
            >
              <Twitter class="h-4 w-4" />
            </a>
          </div>
        </div>

        <div v-for="col in columns" :key="col.title">
          <p class="text-xs font-semibold uppercase tracking-wider text-white/35">{{ col.title }}</p>
          <ul class="mt-4 space-y-2.5">
            <li v-for="link in col.links" :key="link.label">
              <a :href="link.href" class="text-sm text-white/55 transition-colors hover:text-white">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/35 sm:flex-row">
        <p>MIT License</p>
        <p>© {{ new Date().getFullYear() }} Inspira UI</p>
      </div>
    </div>
  </footer>
</template>
