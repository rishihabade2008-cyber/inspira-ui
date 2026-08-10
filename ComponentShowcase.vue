<script setup lang="ts">
import { ref } from "vue";
import { Sparkles, Star, MousePointerClick, Wand2, LayoutGrid } from "lucide-vue-next";

type Category = "Backgrounds" | "Cards" | "Buttons" | "Text" | "Animations" | "Effects";

const categories: Category[] = ["Backgrounds", "Cards", "Buttons", "Text", "Animations", "Effects"];
const active = ref<Category>("Backgrounds");

function onSpotlightMove(e: MouseEvent) {
  const target = e.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--x", `${e.clientX - rect.left}px`);
  target.style.setProperty("--y", `${e.clientY - rect.top}px`);
}
</script>

<template>
  <section id="showcase" class="relative py-28">
    <div class="mx-auto max-w-7xl px-6">
      <div class="max-w-2xl" data-reveal>
        <p class="eyebrow"><LayoutGrid class="h-3.5 w-3.5" /> Live playground</p>
        <h2 class="section-heading mt-5">
          Components that <span class="gradient-text">make your website stand out.</span>
        </h2>
        <p class="mt-4 text-white/50">
          Pick a category and watch the preview change — every effect below runs live, right here.
        </p>
      </div>

      <!-- category tabs -->
      <div class="mt-10 flex flex-wrap gap-2" data-reveal data-reveal-delay="100">
        <button
          v-for="cat in categories"
          :key="cat"
          class="relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300"
          :class="
            active === cat
              ? 'text-white'
              : 'text-white/50 border border-white/10 hover:text-white hover:border-white/25'
          "
          @click="active = cat"
        >
          <span
            v-if="active === cat"
            class="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#8b5cf6,#3b82f6)]"
          />
          <span class="relative">{{ cat }}</span>
        </button>
      </div>

      <!-- preview stage -->
      <div
        class="relative mt-8 min-h-[380px] overflow-hidden rounded-3xl border border-white/8 bg-white/[0.015] p-8 sm:p-12"
        data-reveal
        data-reveal-delay="150"
      >
        <Transition name="fade-swap" mode="out-in">
          <!-- Backgrounds -->
          <div v-if="active === 'Backgrounds'" key="bg" class="relative flex h-[280px] items-center justify-center overflow-hidden rounded-2xl border border-white/8">
            <div class="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_30%,rgba(139,92,246,0.5),transparent_60%),radial-gradient(50%_60%_at_70%_60%,rgba(236,72,153,0.4),transparent_60%),radial-gradient(50%_50%_at_50%_100%,rgba(59,130,246,0.4),transparent_60%)] animate-gradient-x bg-[length:200%_200%]" />
            <div class="absolute inset-0 grid-bg opacity-40" />
            <p class="relative font-mono text-sm text-white/80">&lt;AuroraBackground /&gt;</p>
          </div>

          <!-- Cards -->
          <div v-else-if="active === 'Cards'" key="cards" class="flex h-[280px] items-center justify-center gap-6 [perspective:1000px]">
            <div
              class="group h-48 w-64 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-transform duration-500 hover:[transform:rotateY(8deg)_rotateX(4deg)_scale(1.03)]"
            >
              <Sparkles class="h-6 w-6 text-violet-glow" />
              <p class="mt-4 font-semibold">3D Hover Card</p>
              <p class="mt-2 text-sm text-white/45">Tilts toward your cursor with a soft glow.</p>
            </div>
          </div>

          <!-- Buttons -->
          <div v-else-if="active === 'Buttons'" key="buttons" class="flex h-[280px] flex-col items-center justify-center gap-5">
            <button class="btn-primary animate-pulse-glow">
              <Wand2 class="h-4 w-4" /> Glowing Button
            </button>
            <MovingBorder rounded="rounded-full">
              <button class="rounded-full px-6 py-3 text-sm font-medium text-white/90">Moving Border Button</button>
            </MovingBorder>
          </div>

          <!-- Text -->
          <div v-else-if="active === 'Text'" key="text" class="flex h-[280px] flex-col items-center justify-center gap-4 text-center">
            <p class="gradient-text text-4xl font-extrabold sm:text-5xl">Animated Gradient Text</p>
            <p class="font-mono text-sm text-white/40">&lt;GradientText&gt;Animated Gradient Text&lt;/GradientText&gt;</p>
          </div>

          <!-- Animations -->
          <div v-else-if="active === 'Animations'" key="anim" class="flex h-[280px] items-center justify-center gap-8">
            <div class="h-16 w-16 rounded-2xl bg-[linear-gradient(135deg,#8b5cf6,#3b82f6)] animate-float" />
            <div class="h-16 w-16 rounded-full border-2 border-dashed border-white/20 animate-spin-slow" />
            <div class="h-16 w-16 rounded-2xl bg-[linear-gradient(135deg,#3b82f6,#ec4899)] animate-pulse-glow" />
          </div>

          <!-- Effects -->
          <div
            v-else
            key="effects"
            class="spotlight-card flex h-[280px] items-center justify-center rounded-2xl border border-white/10"
            style="--x: 50%; --y: 50%"
            @mousemove="onSpotlightMove"
          >
            <div class="flex items-center gap-2 text-white/70">
              <MousePointerClick class="h-4 w-4" />
              <span class="text-sm">Move your cursor — spotlight follows</span>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-swap-enter-active,
.fade-swap-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-swap-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.fade-swap-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
