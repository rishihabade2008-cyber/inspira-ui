<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { Sparkles, Github, Menu, X } from "lucide-vue-next";

const scrolled = ref(false);
const mobileOpen = ref(false);

const links = [
  { label: "Components", href: "#showcase" },
  { label: "Docs", href: "#docs" },
  { label: "Templates", href: "#why" },
  { label: "Contribute", href: "#community" },
];

function onScroll() {
  scrolled.value = window.scrollY > 24;
}

onMounted(() => window.addEventListener("scroll", onScroll, { passive: true }));
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));

function closeMobile() {
  mobileOpen.value = false;
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-500"
    :class="scrolled ? 'glass shadow-[0_8px_32px_-16px_rgba(0,0,0,0.6)]' : 'bg-transparent border-b border-transparent'"
  >
    <nav class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
      <a href="#top" class="flex items-center gap-2 group">
        <span
          class="flex h-8 w-8 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#8b5cf6,#3b82f6)] transition-transform duration-300 group-hover:rotate-6"
        >
          <Sparkles class="h-4 w-4 text-white" />
        </span>
        <span class="text-lg font-bold tracking-tight">Inspira UI</span>
      </a>

      <div class="hidden md:flex items-center gap-1">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          class="relative rounded-full px-4 py-2 text-sm text-white/70 transition-colors duration-200 hover:text-white"
        >
          {{ link.label }}
        </a>
      </div>

      <div class="hidden md:flex items-center gap-3">
        <a
          href="https://github.com/unovue/inspira-ui"
          target="_blank"
          rel="noopener"
          class="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/70 transition-all duration-200 hover:border-white/25 hover:text-white hover:-translate-y-0.5"
          aria-label="GitHub"
        >
          <Github class="h-4 w-4" />
        </a>
        <a href="#docs" class="btn-primary !px-5 !py-2 text-sm">Get Started</a>
      </div>

      <button
        class="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white"
        aria-label="Toggle menu"
        @click="mobileOpen = !mobileOpen"
      >
        <Menu v-if="!mobileOpen" class="h-5 w-5" />
        <X v-else class="h-5 w-5" />
      </button>
    </nav>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileOpen" class="md:hidden glass border-t border-white/10 px-6 py-4">
        <div class="flex flex-col gap-1">
          <a
            v-for="link in links"
            :key="link.label"
            :href="link.href"
            class="rounded-lg px-3 py-2.5 text-sm text-white/80 hover:bg-white/5"
            @click="closeMobile"
          >
            {{ link.label }}
          </a>
        </div>
        <div class="mt-4 flex items-center gap-3">
          <a
            href="https://github.com/unovue/inspira-ui"
            target="_blank"
            rel="noopener"
            class="btn-secondary flex-1 !py-2.5 text-sm"
          >
            <Github class="h-4 w-4" /> GitHub
          </a>
          <a href="#docs" class="btn-primary flex-1 !py-2.5 text-sm" @click="closeMobile">Get Started</a>
        </div>
      </div>
    </Transition>
  </header>
</template>
