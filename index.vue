<script setup lang="ts">
import { useReveal } from "~/composables/useReveal";
useReveal();
</script>

<template>
  <main class="relative min-h-screen overflow-x-clip bg-void">
    <Navbar />
    <Hero />
    <Intro />
    <Features />
    <ComponentShowcase />
    <CodePreview />
    <Inspiration />
    <DocumentationPreview />
    <Community />
    <OpenSourceStats />
    <Author />
    <Sponsorship />
    <FinalCTA />
    <Footer />
  </main>
</template>
