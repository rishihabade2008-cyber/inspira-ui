<script setup lang="ts">
import { ref } from "vue";
import { Copy, Check } from "lucide-vue-next";

const copied = ref(false);

const code = `<template>
  <AnimatedCard>
    <h2>Build something beautiful.</h2>
    <GradientText>Ship it with Inspira UI.</GradientText>
  </AnimatedCard>
</template>

<script setup lang="ts">
import { AnimatedCard, GradientText } from "inspira-ui";
<\/script>`;

async function copy() {
  try {
    await navigator.clipboard.writeText(code);
    copied.value = true;
    setTimeout(() => (copied.value = false), 1800);
  } catch {
    copied.value = false;
  }
}

const lines = code.split("\n");

function tokenize(line: string) {
  return line
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/(&quot;.*?&quot;|&#39;.*?&#39;)/g, '<span class="text-emerald-300">$1</span>')
    .replace(/\b(import|from|template|script|setup|lang)\b/g, '<span class="text-pink-glow">$1</span>')
    .replace(/(AnimatedCard|GradientText|h2)/g, '<span class="text-blue-glow">$1</span>');
}
</script>

<template>
  <section class="relative py-28">
    <div class="mx-auto max-w-5xl px-6">
      <div class="text-center" data-reveal>
        <p class="eyebrow mx-auto w-fit">Developer first</p>
        <h2 class="section-heading mt-5">
          Copy. Customize. <span class="gradient-text">Create.</span>
        </h2>
      </div>

      <div class="relative mt-14" data-reveal data-reveal-delay="120">
        <div class="absolute -inset-6 -z-10 rounded-[2rem] bg-[linear-gradient(135deg,#8b5cf6,#3b82f6,#ec4899)] opacity-15 blur-3xl" />
        <div class="glass-card glow-border overflow-hidden">
          <div class="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
            <div class="flex items-center gap-1.5">
              <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span class="ml-3 font-mono text-xs text-white/35">AnimatedCard.vue</span>
            </div>
            <button
              class="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/[0.08]"
              @click="copy"
            >
              <Check v-if="copied" class="h-3.5 w-3.5 text-emerald-400" />
              <Copy v-else class="h-3.5 w-3.5" />
              {{ copied ? "Copied!" : "Copy code" }}
            </button>
          </div>
          <div class="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
            <div v-for="(line, i) in lines" :key="i" class="flex">
              <span class="mr-4 w-5 shrink-0 select-none text-right text-white/20">{{ i + 1 }}</span>
              <span class="whitespace-pre text-white/75" v-html="tokenize(line)" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
