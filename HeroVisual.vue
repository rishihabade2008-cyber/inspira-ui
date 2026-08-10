<script setup lang="ts">
import { Copy, Star, MousePointerClick } from "lucide-vue-next";
</script>

<template>
  <div class="relative mx-auto max-w-md">
    <!-- ambient glow behind the panel -->
    <div class="absolute -inset-10 -z-10 rounded-[3rem] bg-[linear-gradient(135deg,#8b5cf6,#3b82f6,#ec4899)] opacity-20 blur-3xl" />

    <div class="glass-card glow-border animate-float p-5">
      <!-- fake window chrome -->
      <div class="mb-4 flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span class="ml-auto text-[11px] text-white/30 font-mono">Playground.vue</span>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <!-- gradient text mini -->
        <div class="col-span-2 rounded-xl border border-white/8 bg-white/[0.02] p-4">
          <p class="text-[11px] uppercase tracking-wider text-white/35">Text</p>
          <p class="mt-1 gradient-text text-xl font-bold">Ship something beautiful.</p>
        </div>

        <!-- glowing button mini -->
        <div class="rounded-xl border border-white/8 bg-white/[0.02] p-4 flex flex-col justify-between">
          <p class="text-[11px] uppercase tracking-wider text-white/35">Buttons</p>
          <button class="btn-primary mt-3 w-full !py-2 text-xs justify-center">Glow Button</button>
        </div>

        <!-- moving border card mini -->
        <div class="rounded-xl border border-white/8 bg-white/[0.02] p-4">
          <p class="text-[11px] uppercase tracking-wider text-white/35">Border</p>
          <MovingBorder class="mt-3" rounded="rounded-lg">
            <div class="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs text-white/80">
              <MousePointerClick class="h-3 w-3" /> Hover me
            </div>
          </MovingBorder>
        </div>

        <!-- spotlight card mini -->
        <div class="col-span-2 relative overflow-hidden rounded-xl border border-white/8 bg-white/[0.02] p-4 group">
          <div
            class="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style="background: radial-gradient(200px circle at 50% 0%, rgba(139,92,246,0.25), transparent 70%)"
          />
          <p class="relative text-[11px] uppercase tracking-wider text-white/35">Card Spotlight</p>
          <div class="relative mt-2 flex items-center justify-between">
            <div class="flex items-center gap-2 text-sm text-white/80">
              <Star class="h-3.5 w-3.5 text-pink-glow" /> 4.9k stars
            </div>
            <Copy class="h-3.5 w-3.5 text-white/40" />
          </div>
        </div>

        <!-- animated background mini -->
        <div class="col-span-2 relative h-16 overflow-hidden rounded-xl border border-white/8">
          <div class="absolute inset-0 bg-[linear-gradient(120deg,#8b5cf6,#3b82f6,#ec4899,#8b5cf6)] bg-[length:300%_100%] animate-gradient-x opacity-60" />
          <div class="absolute inset-0 grid-bg opacity-30" />
          <p class="relative flex h-full items-center justify-center text-[11px] font-mono text-white/70">
            &lt;AuroraBackground /&gt;
          </p>
        </div>
      </div>
    </div>

    <!-- floating badge chips -->
    <div class="absolute -left-6 top-10 hidden sm:block glass-card glow-border px-3 py-2 text-xs animate-float-delayed">
      <span class="text-white/70">✨ 40+ components</span>
    </div>
    <div class="absolute -right-4 bottom-6 hidden sm:block glass-card glow-border px-3 py-2 text-xs animate-float">
      <span class="text-white/70">⚡ Zero config</span>
    </div>
  </div>
</template>
